---
order: 1
title: Powertrain Motor Mount
slug_id: motor-mount
context: Triton Racing · Formula SAE
label: Mechanical
in_progress: false
categories:
- mechanical
featured: true
summary: Structural optimization of the electric vehicle's motor mount and mounting tabs to improve strength while reducing component mass.
tags:
- SolidWorks
- FEA
- Load calculations
- Design optimization
metrics:
- value: 1.1 → 2.5
  label: Minimum factor of safety
- value: −36%
  label: Weight
layout: project
gallery:
  - src: /images/image15.png
    alt: Final motor mount screenshot
    caption: Screenshot of the CAD for the final version of the motor mount. Between V2 and V3, I removed one of the arms as I was getting a weird stress concentration on it. I also reduced the weight that way, since removing it didn't decrease the FoS by much
  - src: /images/IMG_5301.jpeg
    alt: Motor Mount V1
    caption: Initial Version of the motor mount, I wasn't sure what to start with so I made something similar to the example that was provided with the CAD of the motor
  - src: /images/IMG_5304.jpeg
    alt: Final Motor Mount
    caption: Final version of the motor mount, the material is set to 7075 aluminum. I have a 2.2 FoS on this version after 3 versions
  - src: /images/image2.png
    alt: Initial Motor Mount FEA
    caption: The V1 motor mount FEA showing a min FoS of 1.2
  - src: /images/image6.png
    alt: V2 Motor Mount
    caption: Motor mount V2 with adjusted geometry to compensate for the torque load from the motor. The FoS on this has also increased greatly from the original 1.2 to 2.2
image: /images/image15.png
---

Calculated applied loads from motor torque and secondary forces, set up SolidWorks finite element analysis, and independently iterated the component geometry to improve structural performance.
