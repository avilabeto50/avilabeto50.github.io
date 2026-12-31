## 1. Introduction

Swarm Robotics aims to study multiple simple robots coordinating to accomplish complex tasks via simple instructions. Such behaviors can be seen in nature such as in ants, bees, and birds. Some of the main behaviors studied are task allocation, self-assembly, aggregation, and foraging.

<div class="callout info">
<p>Foraging is where robots navigate an environment to retreive resources and deliver them to a central depot.</p>
</div>

Congestion at the central depot is a major limitation in swarm foraging due to there only being one depot. Prior solutions like predefined queues <a href="#ref-2">[2]</a> reduce collisions but rely on a pre-defined designing process and are unable to dynamically adapt.

### 1.1 Problem Definition

Imagine two robots coming back from opposite directions. Both need to use the same drop-off spot, and only one can fit. How can they take turns if nobody is directing traffic?

<div class="callout info">
<p>The problem addressed in this project is the collision problem that bottlenecks Foraging robots trying to unload resources at the depot. This project proposes a decentralized approach based on dynamic branch formation, where robots form into branch queues in front of the depot. Robot branching has previously been implemented in foraging <a href="#ref-1">[1]</a>.</p>
</div>

Suppose a third robot arrives and finds its path blocked. It can use the robot in front of it as the start of a line. I call each of these lines a branch.

<div class="callout info">
<p>However, in this approach when a robot encounters blocking robots and cannot access the depot directly, it selects one blocker and queues behind it, causing the blocker to enter a branch state. Robots then attach to the tail of any existing branch they find.</p>
</div>

A shorter wait at the depot could come at the cost of a longer trip around it. I wanted to compare both the time robots spent waiting and how much they delivered. The results below explain which measurements were possible.

<div class="callout info">
<p>The proposed approach will be implemented in ARGoS and compared against other queue tail-joining strategies using metrics such as resource throughput, collision time, and drop-off delay. Results aim to demonstrate the scalability and effectiveness of decentralized branching for congestion mitigation.</p>
</div>

## 2. Methods and Design

I used a simulator so I could watch the lines form from above. The experiment file sets up the world the robots move through. The controller tells each robot what to do when it meets another robot.

<div class="callout info">
<p>This experiment was implemented using the ARGoS simulator and building off the code from <a href="#ref-2">[2]</a>. The code for this project can be found at <a href="https://github.com/avilabeto50/DDBQ/blob/main/experiments/DDBQ_TEST.xml">https://github.com/avilabeto50/DDBQ/blob/main/experiments/DDBQ_TEST.xml</a> for the experiment file and <a href="https://github.com/avilabeto50/DDBQ/blob/main/source/CPFA/CPFA_controller.cpp">https://github.com/avilabeto50/DDBQ/blob/main/source/CPFA/CPFA_controller.cpp</a> for the algorithm in the controller file</p>
</div>

### 2.1 Arena Setup

Picture two circles in the middle of a square room. The smaller circle is where a robot drops off its load. The larger one marks where the others stop to wait.

<div class="callout info">
<table>
<caption>Table 1. Arena and experiment parameters used in the DDBQ experiments.</caption>
<thead><tr><th>Parameter</th><th>Value</th></tr></thead>
<tbody>
<tr><td>Arena size</td><td>8.0 × 8.0</td></tr>
<tr><td>Arena center</td><td>(0.0, 0.0)</td></tr>
<tr><td>Depot (nest) center</td><td>(0.0, 0.0)</td></tr>
<tr><td>Depot (nest) radius</td><td>0.2</td></tr>
<tr><td>Branch head ring radius</td><td>0.5</td></tr>
<tr><td>Branch circling offset</td><td>0.2</td></tr>
<tr><td>Number of robots</td><td>16</td></tr>
<tr><td>Robot model</td><td>Foot-Bot</td></tr>
<tr><td>Depot capacity</td><td>1</td></tr>
</tbody>
</table>
</div>

The arena is a simple 8m by 8m environment with one depot at the origin with a radius of 0.2m. The depot has a perimeter line with a ring radius of 0.5m at the origin. Robots approaching the depot will stop at the ring radius perimeter. Only if the depot is free can one robot enter. The rest of the setup is shown in Table 1. An Illustration of the arena setup is shown in Figure 1.

<figure>
  <img src="arena.png" alt="Green: the depot where robots deposit resources. Red: the perimeter ring where robots wait until the depot is free.">
  <figcaption>Figure 1. Green: the depot where robots deposit resources. Red: the perimeter ring where robots wait until the depot is free.</figcaption>
</figure>

### 2.2 Robot States

A robot at the front of a line watches for a chance to enter the depot. A robot farther back watches the neighbor ahead of it. I use six states to keep track of which job each robot is doing.

<div class="callout info">
<p>Robots will behave differently depending on their states. The states are as follows:</p>
<ul>
<li><strong>Searching:</strong> The robot searches the environment for resources</li>
<li><strong>Returning:</strong> The robot collected a resource and is heading straight into the depot</li>
<li><strong>BranchHead:</strong> The robot found a free spot in the depot perimeter but the depot is currently full</li>
<li><strong>BranchMember:</strong> The robot is queued behind another robot in a branch</li>
<li><strong>AtDepot:</strong> The robot is Unloading the resource</li>
<li><strong>Bypassing:</strong> The robot circles the depot to look for an valid location to sit.</li>
</ul>
<p>The state transitions happen based on simple local sensing and communication with nearby robots</p>
</div>

### 2.3 Local Communication and State Transitions

From above, I can see the whole queue. A robot can only see part of it. To work out where it belongs, it needs to know which line its neighbors are in and who is ahead of whom.

<div class="callout info">
<p>Our robots are equipped with cameras and sensors that allow for minimal communication. Each robot has a <em>sensing radius</em> that can detect where the <em>depot perimeter</em> is. A <em>communication radius</em> Allows the robot to exchange information with the robots around it. Each robot can share its <em>current state</em>, a <em>Branch ID</em> and their <em>position index</em> (if they are in a branch).</p>
</div>

The first part of the pseudocode follows a robot on its way back. If it reaches the ring, it can lead a line. If another robot blocks its path, it can join a line instead.

<div class="callout info">
<p>All robots share this local information with robots in their communication radius and change state accordingly. The state transitions are as follows:</p>

<pre><code>if state == Searching:
      explore_environment()
      if resource_found():
          pick_up_resource()
          state = Returning

  else if state == Returning:
      navigate_toward_depot()
      if inside_depot_perimeter():
          state = BranchHead

      else:
          blocking_robot = detect_blocking_robot_or_branch()
          L = estimate_branch_length(blocking_robot)

          else:
              if blocking_robot not in a branch:
                  blocking_robot.state = BranchHead
              join_branch_behind(blocking_robot)
              state = BranchMember</code></pre>
</div>

Once a line forms, the robots have two different decisions to make. The leader checks whether it can enter the depot. The next robot moves up when the leader leaves.

<div class="callout info">

<pre><code>  else if state == BranchHead:
      if has_free_path_to_depot():
          move_into_depot()
          state = AtDepot

  else if state == BranchMember:
      maintain_queue_spacing()
      if parent_robot_moved():
          // this robot becomes the new head of the branch
          state = BranchHead</code></pre>
</div>

Getting in is only half the trip. A robot leaving the depot needs a clear path, so a newcomer that would block the exit keeps circling until it finds somewhere else to wait.

<div class="callout info">

<pre><code>  else if state == AtDepot:
      unload_resource_for(T_unload)
      exit_depot_region()
      state = Searching

  else if state == Bypassing:
      circle_depot_perimeter(clockwise_or_counterclockwise)
      if valid_braanch_position():
          state = Returning</code></pre>
</div>

## 3. Results

The experiments in this paper show the ability for multiple decentralized agents to branch around a specific perimeter. This allows for organized queues to emerge  from only local interactions. We show that the robots were able to transition between their different states described in Section 2.3 and form a stable ring structure around the depot ring perimeter. The ring acted as a doorman that reduced the direct congestion of robots attempting to enter the depot at the same time, allowing for controlled access for every robot. It can be observed that the depot was restricted to a single robot at a time and robots naturally surrounded the depot perimeter waiting for the depot to be available. Once the depot was freed, a single robot left the perimeter and entered the depot. This demonstrates that decentralized state transitions were enough to enforce mutual exclusion at the depot without centralized communication between robots.

### 3.1 Branching and Congestion behavior

As robots approached the perimeter, a lot of robots would collide with each other trying to find an open spot in the perimeter. In these cases, the robots colliding with robots already in the parameter would transition to BranchMembers, attaching to the BranchHead robots already sitting in the parameter ring. This branching reduced collisions near the depot by directing robots into a branch structure instead of having them rush directly to fight for a place in the ring perimeter. The results were consistent with robots avoiding congestion and distributing around the perimeter ring and along branches. A result of these branches can be seen in Figure 2.

<figure>
  <img src="branches.png" alt="Branches of robots forming around the depot.">
  <figcaption>Figure 2. Branches of robots forming around the depot.</figcaption>
</figure>

### 3.2 Exit Corridor and Flow control

A major flaw of having the depot be surrounded is that robots exiting the depot would be trapped in there. To avoid this, a designated exit corridor was implemented. Any robots that reach the perimeter and block this exit corridor would transition into a bypassing state, where ther circled the depot to find a place in the perimeter where they would not block the exit corridor. This significantly reduced collisions near the depot and improved overall stability. Without this constraint, exiting robots collided with incoming agents, causing deadlocks and increased congestion.

### 3.3 Limitations and Future Modifications

Although the queuing and branching mechanisms were shown to relieve congestion, full  foraging behavior was not achieved in the current implementation. While robots were able to search the environment and return toward the depot, the pickup and deposition of resources was not fully integrated. As a result, metrics such as total resources collected or average retrieval time were not measured. However, the observed behaviors demonstrate that the proposed queuing and branching framework is can be effective to mitigate congestion at the depot. These results suggest that the framework can be integrated with standard foraging controllers to enable scalable and collision-resistant resource transport in future work.

## 4. Discussion and Future work

The results in this paper show a promising approach of a dynamic branching queuing mechanism to mitigate depot congestion. The introduction of a perimeter ring around the depot is shown to prevent uncontrolled swarm behavior and enforces some structure to access the depot while remaining decentralized. This significantly reduces congestion compared to naive foraging approaches and demonstrates that coordination based on local states can accomplish complex queue like behavior without explicit global control.

Future work will focus on reintegrating reliable resource pickup and deposition, refining branch member attachment rules, and  evaluating throughput and efficiency.

## References

<ol>
<li id="ref-1">Dohee Lee, Qi Lu, and Tsz-Chiu Au. <em>Dynamic Robot Chain Networks for Swarm Foraging.</em> ICRA, 2022.</li>
<li id="ref-2">Tameem Uz Zaman, Arturo Gonzalez, Tsz-Chiu Au, and Qi Lu. <em>Queue-Based Traffic Management for Collision Reduction in Scalable Swarm Foraging.</em> 2025.</li>
</ol>
