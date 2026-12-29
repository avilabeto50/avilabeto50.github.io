At one point in my simulation, the robots did exactly what I wanted. They formed a neat ring around the depot and waited for the robot inside to finish. Then that robot tried to leave.

Every spot around it was taken.

I was working on **swarm foraging**, where robots spread out to find resources and bring them back to a common drop-off point. I wanted to see whether the robots could organize their own lines as traffic built up. I gave each robot the same set of rules and let it make decisions using information from its neighbors.

## One depot, sixteen robots

I used ARGoS to simulate 16 Foot-Bots in an 8 m × 8 m arena. The depot sits at the center and has room for one robot at a time. I added a waiting ring half a meter from the center so the robots had somewhere to stop before they reached the depot.

<figure>
  <img src="arena.png" alt="ARGoS arena with a green central depot surrounded by a red waiting ring.">
  <figcaption>The green depot has a radius of 0.2 m. The red ring marks the 0.5 m waiting perimeter.</figcaption>
</figure>

I knew where the front of each line should be. What I didn't know was how many lines I'd need, where they'd start, or how long they'd get. Those decisions depend on which direction the robots come from and when they arrive.

## How a line grows

Imagine three robots approaching from the same direction while the depot is busy.

1. **The first robot stops at the ring.** It becomes the head of a new line, which I call a branch.
2. **The second robot finds its path blocked.** It queues behind the first robot and keeps a gap between them.
3. **The third robot finds the branch.** It joins the tail. When the head enters the depot, the robot behind it moves up and takes its place.

Elsewhere on the ring, another robot can start a separate branch. Each robot shares its current state, branch ID and position in the branch with nearby robots. It doesn't need a map of every line around the depot.

<figure>
  <img src="branches.png" alt="Foot-Bots forming short queues behind robots waiting around the depot in ARGoS.">
  <figcaption>Branches grow outward as arriving robots queue behind neighbors already at the ring.</figcaption>
</figure>

## Leaving room to leave

The ring helped with entry. In the runs I observed, one robot at a time moved into the depot. But once the ring filled up, a departing robot faced an entire circle of neighbors waiting for it to get out of their way.

I reserved a corridor for departures and gave the controller a **bypassing** state. A robot that would block the corridor keeps moving around the perimeter until it finds a valid place to wait. That small change left a route through the ring, and I saw fewer collisions between incoming and outgoing robots.

## What I could measure

The simulation showed queues forming, robots taking turns and the exit staying clear. I couldn't tell whether the swarm delivered more resources per minute. Resource pickup and drop-off were only partially integrated, so I had no reliable counts of completed trips or average retrieval times.

The next experiment I'd run would use the same resource locations and starting positions for three controllers. One would approach the depot directly, one would use fixed queues, and one would form branches. I'd track time spent in collisions, time from arrival to drop-off, and deliveries per minute. That would tell me whether the extra distance traveled by a bypassing robot pays off for the swarm.

## Code and related work

The [C++ controller](https://github.com/avilabeto50/DDBQ/blob/main/source/CPFA/CPFA_controller.cpp) contains the robot behavior. The [ARGoS experiment file](https://github.com/avilabeto50/DDBQ/blob/main/experiments/DDBQ_TEST.xml) defines the simulation setup.

I built on the queue management code from Tameem Uz Zaman, Arturo Gonzalez, Tsz-Chiu Au and Qi Lu, *Queue-Based Traffic Management for Collision Reduction in Scalable Swarm Foraging* (2025). For related work on forming chains, see Dohee Lee, Qi Lu and Tsz-Chiu Au, *Dynamic Robot Chain Networks for Swarm Foraging* (ICRA 2022).
