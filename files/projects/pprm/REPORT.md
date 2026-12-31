For our final project in Parallel Computing, we ended up trying to get fifty little robots across a room. We actually started with a paper about a pair of robot arms <a href="#ref-1">[1]</a>.

Imagine reaching for something at the back of a shelf. You can see where your hand needs to go, and there’s enough space for it to fit. Now try doing it without bumping your elbow into anything.

<figure class="compact-figure">
  <a href="../files/projects/pprm/robot-arm.png" title="Open full-size image"><img src="robot-arm.png" width="1024" height="1024" alt="Orange industrial robot arm with a two-finger gripper."></a>
  <figcaption>Even if the gripper fits, the rest of the arm still has to clear the shelf.</figcaption>
</figure>

One thing I liked about the approach Huang and his coauthors took was that they worked on the problem from both ends. They knew how the arm was resting and how they wanted it to end up. So they tried a few moves from each end and looked for a way to join them in the middle.

<figure>
  <a href="../files/projects/pprm/prrtc-overview.png" title="Open full-size image"><img src="prrtc-overview.png" width="1348" height="326" alt="GPU blocks grow branches from the start and goal. Within a block, groups of threads check arm positions along a proposed branch."></a>
  <figcaption>Follow the branches out from “Start” and “Goal.” Each color represents a different move the authors could try at the same time. Huang et al. <a href="#ref-1">[1]</a>, Fig. 1.</figcaption>
</figure>

<div class="callout info">
  <p>Each point in the drawing represents a <em>configuration</em>, the list of the arm’s joint angles. RRT-Connect <a href="#ref-2">[2]</a> builds two rapidly-exploring random trees, one rooted at each end of the motion. In the authors’ parallel version, pRRTC <a href="#ref-1">[1]</a>, groups of workers on the graphics processing unit (GPU) carry out many attempts at once.</p>
  <ol>
    <li>Pick a random configuration and find its nearest neighbor in the smaller tree. Each worker searches part of the tree, then the group compares the closest candidates.</li>
    <li>Move a limited distance from that neighbor toward the sample. Add the new branch if the motion passes the collision checks.</li>
    <li>Try to reach that branch from the other tree, taking one step after another until the trees meet or something blocks the way.</li>
    <li>If the trees meet, trace the branches back to their starting points to recover the route. Otherwise, try another sample until the search runs out of attempts.</li>
  </ol>
</div>

Here’s where the elbow comes back into play. Look at the four circles in the close-up below. Both ends of the move are clear, but part of the move goes right through the gray area. If you only checked where the arm started and where it ended up, you’d miss that entirely.

<figure class="compact-figure">
  <a href="../files/projects/pprm/prrtc-edge.png" title="Open full-size image"><img src="prrtc-edge.png" width="526" height="514" alt="Four circles along a proposed motion. The middle circles overlap a gray obstacle."></a>
  <figcaption>The same move enlarged. Huang et al. <a href="#ref-1">[1]</a>, detail from Fig. 1.</figcaption>
</figure>

This gave the authors a second way to save time. Even if they were only considering a single move, they could check several places along it at once.

<div class="callout info">
  <p>The GPU can run the same instructions on different inputs at once. This is called <em>single instruction, multiple threads</em> (SIMT). Here’s how the authors use it to check a proposed move <a href="#ref-1">[1]</a>.</p>
  <ol>
    <li>Choose intermediate configurations along the move at a specified spacing.</li>
    <li>Assign four threads to each configuration. Together they compute where each part of the arm would be given the joint angles. This calculation is called <em>forward kinematics</em>.</li>
    <li>Reject the move if any of the tested positions results in a collision. Smaller spacing lets the planner check more positions along the same move.</li>
  </ol>
</div>

The authors tried this on shelves, boxes, and crowded tables. They also put two real arms next to each other and moved obstacles into their way. A route that worked a moment ago could be blocked by the time the arm got there.

<div class="figure-pair">
  <figure>
  <a href="../files/projects/pprm/arm-scenes.png" title="Open full-size image"><img src="arm-scenes.png" width="601" height="570" alt="Fifteen simulated scenes with robot arms reaching around shelves, boxes, and tabletops."></a>
  <figcaption>The rooms the authors used for testing. Huang et al. <a href="#ref-1">[1]</a>, Fig. 2, using scenes from Chamzas et al. <a href="#ref-3">[3]</a>.</figcaption>
</figure>
  <figure>
  <a href="../files/projects/pprm/dual-arm-demo.png" title="Open full-size image"><img src="dual-arm-demo.png" width="1387" height="960" alt="Two white robot arms reaching between long moving foam obstacles."></a>
  <figcaption>A frame from the authors’ <a href="https://www.youtube.com/watch?v=okpqftLB6P8">two-arm demonstration</a> <a href="#ref-1">[1]</a>.</figcaption>
</figure>
</div>

How much time did that save them? It depended on which robot they tried. On one of the robots, Fetch, their method was about five times as fast on average as the one they compared it with. On another, Panda, the other method was faster on average <a href="#ref-1">[1]</a>.

<figure>
  <a href="../files/projects/pprm/arm-results.png" title="Open full-size image"><img src="arm-results.png" width="956" height="342" alt="Four plots compare the percentage of problems solved by planning time and path cost for Panda, Fetch, and Baxter."></a>
  <figcaption>The authors’ results for the robot arms. The top row shows how quickly the robots found routes and the bottom row shows how short those routes were. Huang et al. <a href="#ref-1">[1]</a>, Fig. 3.</figcaption>
</figure>

<div class="callout info">
  <p>The right-hand plots compare pRRTC with VAMP-RRTC. Each curve gives the percentage of problems solved within a given time or <em>path cost</em>, the distance traveled through the space of joint configurations. Pick a percentage on the vertical axis and read across. The curve you hit first reached that percentage in less time or at a lower cost.</p>
</div>

## What if every robot wants the same spot?

We wanted to try the same idea of checking many things at once. We changed the problem a bit, though. Instead of figuring out how to move all the joints in one arm, we gave a group of robots a single place to go.

<figure>
  <a href="../files/projects/pprm/swarm.png" title="Open full-size image"><img src="swarm.png" width="480" height="480" alt="Five red robots with blue routes around gray obstacles leading to one green goal in the lower right."></a>
  <figcaption>Our five-robot demo. Start with the two red dots nearest the bottom left and follow their blue lines. The routes cross well before the robots reach the green goal.</figcaption>
</figure>

If you follow any one of those blue lines, getting around the gray obstacles looks easy enough. Now follow two lines at once. What happens if both robots get to the same opening at the same time?

With just five robots we already had ten different pairs to watch. By the time we got to fifty, we had 1,225. Before we could worry about any of those encounters, though, we needed a way to draw the blue lines in the first place.

## How we drew the routes

Imagine laying a sheet of paper over a floor plan, scattering dots across it, and joining any two nearby dots you could walk between in a straight line. Once you’ve drawn enough of those lines, you can plan a trip by following them from one dot to the next.

That’s the idea we borrowed from Kavraki and colleagues <a href="#ref-4">[4]</a>. For our project we used a variation described by Karaman and Frazzoli <a href="#ref-5">[5]</a>. Here’s the version we showed in class.

<figure>
  <a href="../files/projects/pprm/sprm.png" title="Open full-size image"><img src="sprm.png" width="1562" height="396" alt="Algorithm 2, sPRM. Sample free points, find neighbors within a radius, add both directions for each clear connection, and return the graph."></a>
  <figcaption>Karaman and Frazzoli <a href="#ref-5">[5]</a>, <a href="https://arxiv.org/pdf/1105.1186#page=12">Algorithm 2, p. 12</a>. The first line picks the dots. The next four decide which ones to join.</figcaption>
</figure>

<div class="callout info">
  <p>A <em>probabilistic roadmap</em> (PRM) separates building a map from using it to answer a particular request for a route <a href="#ref-4">[4]</a>. The simplified version above, sPRM <a href="#ref-5">[5]</a>, collects all the points first. It returns a graph $G=(V,E)$, where $V$ is the set of points, or vertices, and $E$ is the set of connections, or edges.</p>
  <ol>
    <li>Draw points at random and discard any inside obstacles. In our code we keep 500 points and add the start and goal, giving us 502 vertices.</li>
    <li>For each vertex, find all other vertices within a distance $r$.</li>
    <li>Check the segment joining each pair against every obstacle boundary. We enlarge each obstacle by 10% about its center before testing for intersections.</li>
    <li>If the segment is clear, add an edge in each direction. Give each edge a weight equal to its length.</li>
  </ol>
  <p>The example above takes a fixed radius. We used the radius rule from PRM* <a href="#ref-5">[5]</a>, Algorithm 4. With $n$ vertices in two dimensions, our choice was $r=500\sqrt{\ln(n)/n}$. For 502 vertices, two points have to be within about 55.65 pixels of each other to qualify.</p>
</div>

There’s a good example of why we have to check every line in the drawings below. Try tracing the red route in the second picture. Just before you get to the green dot, the line cuts through the gray square. Our robot would have to discard that part of the route and find another way around.

<div class="figure-pair">
  <figure>
  <a href="../files/projects/pprm/roadmap-construction.png" title="Open full-size image"><img src="roadmap-construction.png" width="1806" height="1184" alt="Black points and lines form a map with a red route from the lower left to the upper right. Some lines cross gray blocks."></a>
  <figcaption>The dots and possible connections. University of Illinois <a href="#ref-6">[6]</a>, slide 5.</figcaption>
</figure>
  <figure>
  <a href="../files/projects/pprm/roadmap-query.png" title="Open full-size image"><img src="roadmap-query.png" width="1418" height="796" alt="A red route winds around a square but passes through its upper edge before reaching the green goal."></a>
  <figcaption>A suggested route from start to goal. University of Illinois <a href="#ref-6">[6]</a>, slide 6.</figcaption>
</figure>
</div>

That still leaves us with a choice. Say we can reach the same spot by taking three long stretches or five short ones. Which way gets us there in less distance? In our first version, we kept track of the shortest way we’d found to get to each dot.

<div class="callout info">
  <p>We used Dijkstra’s algorithm <a href="#ref-7">[7]</a> to find the shortest path on each robot’s roadmap.</p>
  <ol>
    <li>Set the distance to the start to zero and all other distances to infinity. Put the start in a priority queue, which returns the smallest distance first.</li>
    <li>Remove the nearest unvisited vertex. Since edge lengths are nonnegative, no later detour can improve its distance.</li>
    <li>Try reaching each neighbor through that vertex. If the new route is shorter, save it and put the neighbor in the queue. For example, a 30-pixel trip followed by a 12-pixel step improves a previous best of 50 pixels to 42. This update is called <em>relaxation</em>.</li>
    <li>Repeat until the goal comes out of the queue or the queue empties. In the second case, the roadmap has no path to the goal. A path might still exist in the room.</li>
  </ol>
</div>

## What happens when two robots meet?

Once we got the robots moving, we ran into a problem with our first version. Whenever two robots got in each other’s way, we stopped everybody and drew all the routes again. Imagine being one step away from the goal and having to wait because two robots on the other side of the room bumped into each other.

We went back to the idea from the paper. If we’re going to draw all these maps, why check one line at a time? Whether a line on the left side of the room hits a wall has nothing to do with whether a line on the right side does. We could check both at once. We could even do something similar when choosing the shortest route.

<div class="callout info">
  <p>We called our parallel implementation <em>pPRM</em>. We used PyTorch to group the inputs into arrays of numbers called <em>tensors</em>. That let us perform the same operations on many points or edges at once, either on the computer’s main processor (CPU) or on the GPU.</p>
  <ol>
    <li>Generate 2,048 candidate points at a time. Filter out points inside the enlarged obstacles until we have 500 free points.</li>
    <li>Add the start and goal, then compute a 502 × 502 table of distances. Keep pairs within the connection radius, counting each pair once.</li>
    <li>Check up to 4,096 segments at a time against the obstacle boundaries. Store each clear distance in both directions in a weight matrix $W$. A missing connection has infinite weight.</li>
    <li>Let $d(v)$ be the best distance so far to vertex $v$. Start with zero at the source and infinity elsewhere. For each $v$, compare its current distance with every possible new total $d(u)+W(u,v)$. If a route through $u$ improves the distance, record both the new distance and the preceding vertex.</li>
    <li>Repeat these updates across all vertices until nothing improves or we finish 501 rounds, one fewer than the number of vertices. If the goal is reachable, follow the recorded vertices back to the start and reverse the sequence.</li>
  </ol>
</div>

That helped with the time it took to draw a map. We still had that robot waiting a step away from the goal, though. We changed the simulation so only the robots headed for a close call would ask for new routes. Everyone else could keep going.

<div class="callout info">
  <p>A crossing only matters if the robots get there together. We check for that by comparing where we expect each robot to be at the same instant.</p>
  <ol>
    <li>Every third frame, estimate the robots’ positions for the next three frames. Each frame is one update of the simulation.</li>
    <li>Compare each pair. For $n$ robots there are $n(n-1)/2$ distinct pairs. Flag both robots if the predicted distance between their centers falls below the sum of their radii.</li>
    <li>Put requests for new routes into a queue. A group of worker threads handles them while the other robots keep their paths.</li>
    <li>Give each affected robot its new route when one becomes available. The planner checks fixed obstacles without reserving crossing times, so another conflict is still possible.</li>
  </ol>
</div>

## How much time did we save?

We started with five robots, then tried ten, twenty, and fifty. For each group we kept the room and the starting positions the same while we tried three ways of drawing the routes. We stopped the clock before any of the robots moved.

<div class="callout info">
  <p>We compared sequential PRM on the CPU, pPRM on the CPU, and pPRM on the GPU. All three built one robot’s roadmap at a time. The parallel work took place inside each roadmap. Each trial used five obstacles and a shared goal. We ran each group size with a fixed random seed, a number that lets us recreate the same room, then repeated it with a new seed. Each point in the plots represents a single run.</p>
</div>

The biggest improvement came from checking lots of lines together. With twenty robots, the time went from 3.09 seconds to 0.29 seconds on the same processor. We found a route for every robot both times.

<figure>
  <a href="../files/projects/pprm/sequential_vs_parallel_cpu.png" title="Open full-size image"><img src="sequential_vs_parallel_cpu.png" width="1280" height="960" alt="With 50 robots, sequential planning took 9.35 seconds and parallel CPU planning took 0.88 seconds."></a>
  <figcaption>The orange line shows our first version. The blue line shows what happened when we checked many connections at once. At twenty robots, the second version was about 10.5 times as fast.</figcaption>
</figure>

We then tried running the faster version on the graphics card. With twenty robots, that brought the time down to 0.18 seconds. With five robots, though, it actually took longer. You can see the two lines switch places between five and ten.

<figure>
  <a href="../files/projects/pprm/parallel_cpu_vs_gpu.png" title="Open full-size image"><img src="parallel_cpu_vs_gpu.png" width="1280" height="960" alt="In the fixed rooms, parallel CPU planning was faster with 5 robots. GPU planning was faster with 10, 20 and 50."></a>
  <figcaption>The blue line is the same as in the first plot, on a different scale. The orange line now shows the graphics card. With fifty robots, the two runs took 0.88 and 0.62 seconds, and both found 48 routes.</figcaption>
</figure>

We changed the rooms and tried again. With fifty robots, both faster versions finished in under a second. If we’d only looked at the clock, we would have missed something. Our first version took over eight seconds, but it was the only one that found a route for all fifty robots.

<figure>
  <a href="../files/projects/pprm/random_seed_run.png" title="Open full-size image"><img src="random_seed_run.png" width="1280" height="960" alt="Second set of rooms. Sequential planning rises from 0.80 to 8.13 seconds. Both parallel versions remain below one second."></a>
  <figcaption>In the second set of rooms, the first version found 50 routes in 8.13 seconds. The two faster runs each found 49 routes, in 0.79 and 0.63 seconds.</figcaption>
</figure>

Think back to the dots on the floor plan. If the only way across the room is through a narrow gap, what happens if none of the dots land near it? We drew the dots at random, and the two versions didn’t always put them in the same places. They could disagree about whether there was a way through even when we gave them the exact same room.

## Could everyone share one map?

We ended up drawing fifty maps of a room whose walls never moved. I’d like to try drawing one map and letting each robot join it from wherever it starts.

That still leaves my favorite question from the five-robot demo. When two robots reach the same gap, who goes first? Next time, I’d keep the clock running until the last robot arrived and count how often the robots bumped into one another along the way.

<a href="https://github.com/avilabeto50/pPRM-">Explore the project on GitHub</a> · <a href="../files/projects/pprm/prm_timing_results.csv" download>Download all 24 measurements (CSV)</a>

## Sources and figure credits

<ol>
  <li id="ref-1">Chih H. Huang, Pranav Jadhav, Brian Plancher, and Zachary Kingston. <a href="https://arxiv.org/pdf/2503.06757">pRRTC: GPU-Parallel RRT-Connect for Fast, Consistent, and Low-Cost Motion Planning</a>. ICRA 2026. See Algorithms 1–2 and Figures 1–3 in the 2025 preprint. <a href="https://commalab.org/papers/pRRTC/">Project and video</a>.</li>
  <li id="ref-2">James J. Kuffner Jr. and Steven M. LaValle. <a href="https://doi.org/10.1109/ROBOT.2000.844730">RRT-Connect: An Efficient Approach to Single-Query Path Planning</a>. ICRA, 2000, pp. 995–1001.</li>
  <li id="ref-3">C. Chamzas et al. <a href="https://doi.org/10.1109/LRA.2021.3133603">MotionBenchMaker: A Tool to Generate and Benchmark Motion Planning Datasets</a>. IEEE Robotics and Automation Letters 7(2), 2022, pp. 882–889.</li>
  <li id="ref-4">Lydia E. Kavraki, Petr Švestka, Jean-Claude Latombe, and Mark H. Overmars. <a href="https://doi.org/10.1109/70.508439">Probabilistic Roadmaps for Path Planning in High-Dimensional Configuration Spaces</a>. IEEE Transactions on Robotics and Automation 12(4), 1996, pp. 566–580. <a href="https://kavrakilab.org/publications/kavraki-svestka1996probabilistic-roadmaps-for.html">Original PRM paper and preprint</a>.</li>
  <li id="ref-5">Sertac Karaman and Emilio Frazzoli. <a href="https://doi.org/10.1177/0278364911406761">Sampling-based Algorithms for Optimal Motion Planning</a>. The International Journal of Robotics Research 30(7), 2011, pp. 846–894. <a href="https://arxiv.org/pdf/1105.1186#page=12">Algorithm 2 (sPRM)</a> and <a href="https://arxiv.org/pdf/1105.1186#page=14">Algorithm 4 (PRM*)</a>.</li>
  <li id="ref-6">Department of Electrical and Computer Engineering, University of Illinois Urbana-Champaign. <a href="https://publish.illinois.edu/ece470-intro-robotics/files/2025/03/motionplanning2.pdf#page=5">Motion Planning II: Probabilistic Road Maps and A* Search</a>. Introduction to Robotics, Spring 2025, slides 5–6.</li>
  <li id="ref-7">Edsger W. Dijkstra. <a href="https://doi.org/10.1007/BF01386390">A Note on Two Problems in Connexion with Graphs</a>. Numerische Mathematik 1, 1959, pp. 269–271.</li>
</ol>

The five-robot scene and the three timing plots come from our class project.
