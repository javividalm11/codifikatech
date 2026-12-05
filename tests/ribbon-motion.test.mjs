import test from 'node:test';
import assert from 'node:assert/strict';
import { Quaternion, Vector3 } from 'three';
import {
  RIBBON_MOTIONS,
  sampleRibbonMotion,
  ActiveSceneClock,
} from '../lib/webgl/ribbon-motion.ts';

function rotation(index, time) {
  const definition = RIBBON_MOTIONS[index];
  const pose = sampleRibbonMotion(index, time);
  return new Quaternion()
    .setFromAxisAngle(new Vector3(...definition.spinAxis).normalize(), pose.spin)
    .multiply(
      new Quaternion().setFromAxisAngle(new Vector3(...definition.tiltAxis).normalize(), pose.tilt),
    );
}

test('each ribbon closes its orientation, reflections and angular velocity without a stop', () => {
  assert.deepEqual(
    RIBBON_MOTIONS.map((ribbon) => ribbon.period),
    [16, 20, 24],
  );
  for (const [index, motion] of RIBBON_MOTIONS.entries()) {
    assert.ok(motion.tilt >= (5 * Math.PI) / 180 && motion.tilt <= (8 * Math.PI) / 180);
    for (let step = 0; step <= 48; step++) {
      const time = (step / 48) * motion.period;
      const first = rotation(index, time);
      const repeated = rotation(index, time + motion.period);
      assert.ok(1 - Math.abs(first.dot(repeated)) < 1e-12);
      const pose = sampleRibbonMotion(index, time);
      const nextPose = sampleRibbonMotion(index, time + motion.period);
      assert.ok(Math.abs(pose.reflection - nextPose.reflection) < 1e-12);
      assert.ok(Math.abs(pose.tilt) <= motion.tilt + 1e-12);
      const dt = 0.001;
      const velocity = rotation(index, time - dt).angleTo(rotation(index, time + dt)) / (2 * dt);
      const repeatedVelocity =
        rotation(index, time + motion.period - dt).angleTo(
          rotation(index, time + motion.period + dt),
        ) /
        (2 * dt);
      assert.ok(velocity > 0.009, 'The paired axes must not stop together');
      assert.ok(Math.abs(velocity - repeatedVelocity) < 1e-5);
    }
  }
});

test('ribbons have different axes, phase and direction with independently changing orientations', () => {
  assert.equal(new Set(RIBBON_MOTIONS.map((ribbon) => ribbon.phase)).size, 3);
  assert.ok(RIBBON_MOTIONS.some((ribbon) => ribbon.direction < 0));
  const deltas = RIBBON_MOTIONS.map((_, index) => rotation(index, 0).angleTo(rotation(index, 4)));
  assert.ok(deltas.every((value) => value > 0.015));
  assert.ok(Math.max(...deltas) - Math.min(...deltas) > 0.015);
});

test('pause and offscreen intervals preserve displayed time and resume from the same frame', () => {
  const clock = new ActiveSceneClock();
  assert.equal(clock.sample(1000), 0);
  assert.equal(clock.sample(1500), 0.5);
  clock.hold();
  assert.equal(clock.sample(100000), 0.5);
  assert.equal(clock.sample(100250), 0.75);
  clock.hold();
  clock.hold();
  assert.equal(clock.sample(500000), 0.75);
});
