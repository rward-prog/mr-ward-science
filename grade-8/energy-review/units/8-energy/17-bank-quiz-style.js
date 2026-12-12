'use strict';
/* ===== Quiz-style questions, modeled on last year's Unit 3 mini quiz (wording is new, never copied) =====
   QS-F##  = "Which statement is true?" with four statements (the multiple-choice style).
   QT-F##  = True/False, then pick the reason (four choices, so students must justify the verdict).
   Templates: weight given in newtons, PE and KE half-way down a hill, a measurement that cannot be right. */

/* QT: statement, isTrue, right reason, and three wrong (reason, why) pairs:
   w[0] pairs with the OPPOSITE verdict, w[1] with the SAME verdict but a bad reason, w[2] with the OPPOSITE verdict. */
function QT(id, topic, prior, statement, isTrue, rr, w) {
  const v = isTrue ? 'True' : 'False', o = isTrue ? 'False' : 'True';
  F(id, topic, prior, 'True or false, and why? <b>' + statement + '</b>', v + ', because ' + rr,
    [[o + ', because ' + w[0][0], 'The verdict is the wrong way round. ' + w[0][1]], [v + ', because ' + w[1][0], 'The verdict is right, but this reason does not hold. ' + w[1][1]], [o + ', because ' + w[2][0], 'The verdict is the wrong way round. ' + w[2][1]]],
    'The statement is ' + v.toLowerCase() + ': ' + rr + '.');
}
QT('QT-F01', 'work', 35, 'Lifting an 18 N bag of apples 2.0 m above the floor requires 0 joules of work.', false,
  'the bag moves 2.0 m in the direction of the lifting force, so W = F d = 36 J',
  [['the bag ends up at rest, so no work was done', 'Work depends on the force and the distance moved, not on whether the object is moving at the end.'], ['work is only done when the object moves sideways', 'Lifting up counts. The motion just has to be in the direction of the force.'], ['work is only done when the force is bigger than 20 N', 'There is no minimum force. Any force that moves an object in its direction does work.']]);
QT('QT-F02', 'ke', 45, 'Kinetic energy depends more on an object’s mass than on its velocity.', false,
  'velocity is squared in KE = ½ m v², so doubling the velocity makes the KE four times bigger, while doubling the mass only doubles it',
  [['the mass comes first in the formula', 'The order in the formula does not matter. The exponent does.'], ['kinetic energy does not depend on mass at all', 'Mass is in the formula, so it matters. It just matters less than velocity.'], ['a heavier object always has more KE than a lighter one at any velocity', 'A fast light object can have more KE than a slow heavy one.']]);
QT('QT-F03', 'what', 30, 'A suitcase on a high luggage rack has a potential energy of 85 newtons.', false,
  'energy is measured in joules, and the newton is a unit of force',
  [['the suitcase has weight, and weight is measured in newtons', 'Weight is a force in newtons, but the potential energy is an energy, so its unit is the joule.'], ['a suitcase on a rack has no potential energy', 'The suitcase is raised, so it stores gravitational potential energy.'], ['potential energy is stored force', 'Potential energy is stored energy, not stored force.']]);
QT('QT-F04', 'cons', 40, 'At the top of its path, a ball thrown straight up has no kinetic energy.', true,
  'it stops for an instant, so its velocity is zero and KE = ½ m v² = 0',
  [['the ball always has kinetic energy while it is in the air', 'At the top the ball has stopped for an instant, so its KE is zero.'], ['the ball is at its lowest height there', 'The top is the highest point, not the lowest.'], ['its potential energy is zero there', 'The PE is at its greatest at the top.']]);
QT('QT-F05', 'cons', 55, 'A 2.0 kg rock and a 4.0 kg rock dropped from the same height have the same kinetic energy just before they land.', false,
  'they land with the same velocity, but KE = ½ m v², so the heavier rock has more KE',
  [['they fell the same height', 'Both started with different PE (m g h), so they end with different KE.'], ['the lighter rock lands faster', 'Without air resistance both land with the same velocity.'], ['gravity pulls on both equally', 'Gravity pulls harder on the heavier rock, which is why it ends up with more energy.']]);
QT('QT-F06', 'work', 40, 'A student carrying a box across a level room at constant velocity is doing work on the box.', false,
  'the carrying force is upward but the box moves sideways, so the force is not in the direction of the motion',
  [['the student is using force', 'Using force is not enough. The object must move in the direction of the force.'], ['the box is not heavy enough', 'The weight of the box does not decide it. The direction of the motion does.'], ['the box is moving', 'Moving is not enough. The motion must be along the force.']]);
QT('QT-F07', 'cons', 40, 'When a bouncing ball rises to a lower height after each bounce, energy is destroyed.', false,
  'energy is conserved, and the missing mechanical energy changed into thermal energy and sound',
  [['the ball’s total energy decreased', 'The mechanical energy decreased, but the total energy stayed the same.'], ['the ball gains energy from the floor each bounce', 'The floor does not add energy. The ball ends up with less mechanical energy.'], ['friction destroys energy', 'Friction changes mechanical energy into thermal energy. It does not destroy it.']]);
QT('QT-F08', 'eff', 40, 'A machine with very little friction can be 100% efficient.', false,
  'some energy always becomes thermal energy, so the work output is always less than the work input',
  [['less friction means no energy is lost', 'Even with very little friction, some energy is always lost.'], ['100% efficiency means no energy is used', 'It would mean all of the input becomes useful output.'], ['energy cannot be lost', 'Energy is never destroyed, but it can become non-useful forms like heat.']]);
QT('QT-F09', 'pe', 30, 'If the mass stays the same, doubling an object’s height doubles its gravitational potential energy.', true,
  'PE = m g h is directly proportional to height',
  [['height is squared in the formula', 'Height is not squared in PE = m g h. Velocity is the one that is squared, in KE.'], ['g also doubles when the height doubles', 'g stays at 9.8 m/s² near the ground.'], ['PE depends only on mass', 'PE depends on mass and height.']]);
QT('QT-F10', 'power', 40, 'Two students who climb the same stairs in different times do the same work but have different power.', true,
  'the work m g h is the same, but power = work ÷ time is different when the time is different',
  [['power is the same when the work is the same', 'Power also depends on the time.'], ['the slower student weighs more', 'Their weights are not the issue. The time is.'], ['the faster student does less work', 'Both lift themselves the same height, so the work is the same.']]);

/* ---- "Which statement is true?" in the quiz's multiple-choice style ---- */
F('QS-F01', 'what', 15, 'Which statement about energy is true?', 'Energy is the ability to cause a change or do work',
  [['Only objects that are moving have energy', 'Objects at rest can have stored (potential) energy.'], ['Only objects that are at rest have energy', 'Moving objects have kinetic energy.'], ['Energy is how fast work gets done', 'That is power.']],
  'Energy is the ability to cause a change or the ability to do work.');
F('QS-F02', 'pe', 25, 'The gravitational potential energy of an object depends on', 'both its mass and its height above the ground',
  [['only how fast it is moving', 'Velocity is part of kinetic energy, not gravitational PE.'], ['only its mass', 'Height matters too: PE = m g h.'], ['only its height', 'Mass matters too: PE = m g h.']],
  'PE = m g h. Both mass and height are in the formula.');
F('QS-F03', 'what', 25, 'Which object has kinetic energy and potential energy at the same time?', 'A child sliding down a playground slide',
  [['A book resting on a high shelf', 'It is raised but not moving, so only potential energy.'], ['A soccer ball rolling across a flat field', 'It is moving but not raised, so only kinetic energy.'], ['A charged battery sitting on a table', 'It stores chemical energy (potential) but nothing is moving.']],
  'The child is moving (kinetic) and is above the ground (potential).');
F('QS-F04', 'cons', 50, 'A 4.0 kg rock and a 1.0 kg rock are dropped from the same height. Ignore air resistance. Which statement is correct just before they hit the ground?', 'They have the same velocity, but the 4.0 kg rock has more kinetic energy',
  [['The 4.0 kg rock has the greater velocity and more kinetic energy', 'Mass does not change the velocity of a falling object. Both land with the same velocity.'], ['They have the same kinetic energy because they fell the same height', 'They fell the same height, but KE = ½ m v², so the heavier rock has more KE.'], ['The 1.0 kg rock has the greater velocity because it weighs less', 'Without air resistance mass does not change how fast an object falls.']],
  'm g h = ½ m v² gives the same v for both. KE = ½ m v² is bigger for the heavier rock.');
F('QS-F05', 'cons', 45, 'The same 4.0 kg rock and 1.0 kg rock are held at the same height just before they are dropped. How do their gravitational potential energies compare?', 'The 4.0 kg rock has four times as much PE',
  [['They have the same PE because they are at the same height', 'PE = m g h also depends on mass.'], ['The 1.0 kg rock has more PE', 'More mass means more PE at the same height.'], ['The 4.0 kg rock has twice as much PE', 'PE is directly proportional to mass: 4.0 ÷ 1.0 = 4.']],
  'PE = m g h. Same g and h, so the PE is proportional to mass: four times as much.');
F('QS-F06', 'ke', 35, 'Which change gives an object the most extra kinetic energy?', 'Doubling its velocity',
  [['Doubling its mass', 'Doubling the mass doubles the KE. Doubling the velocity multiplies it by four.'], ['Increasing its mass by 50%', 'That raises the KE by 50%. Doubling the velocity raises it by 300%.'], ['Increasing its height', 'Height changes potential energy, not kinetic energy.']],
  'KE = ½ m v². The velocity is squared, so doubling it multiplies the KE by 4.');
F('QS-F07', 'what', 20, 'A book sits on a high shelf. Its potential energy would be measured in', 'joules',
  [['newtons', 'The newton is a unit of force.'], ['watts', 'The watt is a unit of power.'], ['meters', 'The meter is a unit of distance.']],
  'All forms of energy, including potential energy, are measured in joules.');
F('QS-F08', 'work', 35, 'In which situation is NO work being done on the object that is named?', 'A mover carries a couch along a level hallway at constant velocity',
  [['A mover lifts a couch up onto a truck', 'The lifting force and the upward motion are in the same direction, so this is work.'], ['A tugboat pulls a barge down a river', 'The pull and the motion are in the same direction, so this is work.'], ['A student pushes a stalled scooter along the sidewalk', 'The push and the motion are in the same direction, so this is work.']],
  'Carrying level: the force on the couch is up, but the motion is sideways, so no work is done on it.');
F('QS-F09', 'cons', 35, 'A ball is thrown straight up. Which statement is true at its highest point?', 'Its kinetic energy is zero and its potential energy is at its maximum',
  [['Its kinetic energy is at its maximum', 'At the top the ball has stopped for an instant.'], ['Both its kinetic energy and its potential energy are zero', 'The ball is high above the ground, so its PE is large.'], ['Its potential energy is zero', 'The top is the highest point, so the PE is at its maximum.']],
  'At the top v = 0, so KE = 0, and all the mechanical energy is PE.');

/* ---- templates ---- */
T('PE-T7', 'pe', 35, 'PE from a weight given in newtons', function () {
  return tryGen('PE-T7', function () {
    const W = pick([12, 18, 24, 30, 45, 60, 85]), h = pick([1.5, 2.0, 2.5, 3.0, 4.0, 5.0]), what = pick(['a bag of flour', 'a backpack', 'a toolbox', 'a box of books']);
    return numQ({ n: 2, unit: ' J', right: W * h,
      prompt: 'A ' + W + ' N ' + what.replace(/^a /, '') + ' sits on a shelf ' + d2(h) + ' m above the floor. What is its gravitational potential energy?',
      wrongs: [[W / h, 'The weight is already a force (m g). Multiply it by the height. Do not divide.'], [W * GE * h, 'The weight is already in newtons, so g is already included. Do not multiply by 9.8 again.'], [W + h, 'Weight and height are multiplied, not added.']],
      explain: 'Weight = m g, so PE = m g h = (weight) × h = ' + W + ' N × ' + d2(h) + ' m = ' + show(W * h, 2) + ' J.', hint: 'The weight in newtons is m g. So PE = weight × height.', meta: { W: W, h: h } });
  });
});
T('WRK-T7', 'work', 35, 'Work to lift something whose weight is given in newtons', function () {
  return tryGen('WRK-T7', function () {
    const W = pick([12, 18, 24, 30, 36, 45, 60]), h = pick([0.50, 0.80, 1.2, 1.5, 2.0, 3.0]);
    return numQ({ n: 2, unit: ' J', right: W * h,
      prompt: 'A student lifts an ' + (W === 18 ? '18' : W) + ' N bag straight up ' + fmt(h, 2) + ' m and holds it there, at rest. How much work did the student do while lifting it?',
      wrongs: [[0, 'The bag does not need to be moving at the end. The lifting force moved it ' + fmt(h, 2) + ' m, so work was done.'], [W / h, 'Work is force times distance, not force divided by distance.'], [W * h / 2, 'The ½ belongs to kinetic energy. Work is W = F d.']],
      explain: 'W = F d = (' + W + ' N)(' + fmt(h, 2) + ' m) = ' + show(W * h, 2) + ' J.', hint: 'The lifting force equals the weight, and it acts through the height lifted.', meta: { W: W, h: h } });
  });
});
T('CON-T7', 'cons', 50, 'PE half-way down a hill', function () {
  return tryGen('CON-T7', function () {
    const m = pick([240, 360, 450, 535, 640, 780]), H = pick([60, 80, 90, 110, 120]), f = gg => 0.5 * m * gg * H;
    return numQ({ n: 3, unit: ' J', right: f(GE), gf: f,
      prompt: 'A ' + m + ' kg roller coaster car starts at rest at the top of a ' + d2(H) + ' m hill. What is its potential energy when it is half-way down the hill (at a height of ' + d2(H / 2) + ' m)?',
      wrongs: [[m * GE * H, 'This is the PE at the top. Half-way down, the height is only half as much.'], [0.25 * m * GE * H, 'The PE is proportional to height, not height squared. Half the height gives half the PE.'], [m * GE * H / 2 / 2 + m * GE * H, 'This is more than the PE at the top, which is impossible on the way down.']],
      explain: 'PE = m g h = (' + m + ')(9.8)(' + d2(H / 2) + ') = ' + show(f(GE), 3) + ' J.', hint: 'Use the height of the car at that point, which is half of the hill’s height.', meta: { m: m, H: H } });
  });
});
T('CON-T8', 'cons', 55, 'KE half-way down a hill (no friction)', function () {
  return tryGen('CON-T8', function () {
    const m = pick([240, 360, 450, 535, 640, 780]), H = pick([60, 80, 90, 110, 120]), f = gg => 0.5 * m * gg * H;
    return numQ({ n: 3, unit: ' J', right: f(GE), gf: f,
      prompt: 'A ' + m + ' kg roller coaster car starts at rest at the top of a ' + d2(H) + ' m hill. Assume mechanical energy is conserved. How much kinetic energy does the car have half-way down the hill?',
      wrongs: [[m * GE * H, 'This is ALL of the starting energy. Half-way down, half of it is still PE.'], [0.25 * m * GE * H, 'Half the PE has turned into KE, which is one half of the total, not one quarter.'], [0, 'The car is moving, so it has kinetic energy. It started at rest only at the top.']],
      explain: 'Total energy = PE at the top = m g H = ' + show(m * GE * H, 3) + ' J. Half-way down the PE is half of that, so the KE is the other half: ' + show(f(GE), 3) + ' J.', hint: 'KE_i + PE_i = KE_f + PE_f. At the top, KE = 0. Half-way down, PE has dropped to half.', meta: { m: m, H: H } });
  });
});
T('CON-T10', 'cons', 70, 'A measurement that cannot be right', function () {
  return tryGen('CON-T10', function () {
    const m = pick([45, 54, 60, 65, 72]), h = pick([3.0, 4.0, 5.0]), vmax = Math.sqrt(2 * GE * h), vm = Math.round(vmax * pick([1.2, 1.3, 1.4, 1.5]));
    const KE = 0.5 * m * vm * vm, PE = m * GE * h;
    if (KE < 1.15 * PE || sig(PE, 2) !== sig(m * 9.81 * h, 2) || Math.abs(sig(KE, 2) - sig(PE, 2)) < 1) return null;
    const k = show(KE, 2), p = show(PE, 2), nm = oneName();
    return { prompt: nm + ' measures a ' + m + ' kg diver, who dives from rest off a board ' + d2(h) + ' m above the water, and records a velocity of ' + d2(vm) + ' m/s just before she hits the water. Ignore air resistance. Which statement shows that the measured velocity must be wrong?',
      right: 'The KE at that velocity is ' + k + ' J, which is MORE than the ' + p + ' J of PE she started with. Energy cannot be created, so she cannot hit the water this fast.',
      wrongs: [['The KE at that velocity is ' + k + ' J, which is more than the ' + p + ' J of PE she started with. That is fine, because the diver also gains energy by jumping.', 'A diver who steps off from rest does not add energy. The only energy source is the PE at the top.'],
        ['The KE and the PE must be exactly equal at the water, and they are not, so the measurement is wrong.', 'Real dives lose a little energy to air resistance, so the KE can be a little LESS than the PE. It can never be more.'],
        ['Velocity should be measured in joules, not in m/s.', 'Velocity is correctly measured in m/s. Joules are for energy.']],
      explain: 'Starting PE = m g h = ' + p + ' J. At ' + d2(vm) + ' m/s the KE would be ½ m v² = ' + k + ' J. A diver cannot end up with more energy than she started with, so the measured velocity must be wrong (the most it could be is about ' + show(vmax, 2) + ' m/s).',
      hint: 'Compare the KE from the measured velocity with the PE at the top. Which one is bigger? Is that allowed?', meta: { m: m, h: h, vm: vm } };
  });
});
