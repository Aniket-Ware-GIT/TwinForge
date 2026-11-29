# Simulation model

Fixed step is 0.25 seconds; larger steps are subdivided. A seeded linear congruential generator controls arrivals and variation. WIP is capped at 36. Products traverse feed, CNC, assembly, inspection and sort.

Illustrative thermal equation: `T += dt × 0.035 × (24 + 44L + faultHeat − T)`. Vibration combines baseline, load, wear and fault. Wear grows with elapsed load; health is `100 − wear`. Power is baseline plus load, and energy integrates kW × seconds. Inspection quality uses CNC health, vibration, temperature above 65°C and seeded variation; defect probability rises under sustained high temperature. Parameters are not calibrated to equipment. Overheat fault heat is applied while running and removed while stopped, allowing automatic recovery.

Maintenance risk combines temperature above 55°C, vibration and wear. Automatic thermal stop is 78°C, recovery is 60°C. OEE uses availability, performance (ideal rate one unit per eight seconds, capped at one), and accepted share. Zero denominators return zero. Downtime currently sums machine stop time across assets and may exceed elapsed simulation time, so refine before interpreting plant-level availability.
