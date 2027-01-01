// Inverse kinematics: given where a limb starts and where its end must be, find the joint.
// Two bones have an exact answer (the law of cosines), so nothing here iterates.
import * as THREE from 'three';

const d = new THREE.Vector3(), p = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), m = new THREE.Matrix4();

// root -> joint -> end, with bone lengths l1 and l2. The joint bends toward `pole`.
// Writes the joint, and the end as well, because a target out of reach is pulled in.
export function twoBone(root, target, pole, l1, l2, joint, end) {
  d.subVectors(target, root); const L = Math.min(Math.max(d.length(), Math.abs(l1 - l2) + 1e-3), (l1 + l2) * 0.9995); d.normalize();
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  p.copy(pole).addScaledVector(d, -pole.dot(d)); if (p.lengthSq() < 1e-8) p.set(d.y, -d.x, 0); p.normalize();
  joint.copy(root).addScaledVector(d, x).addScaledVector(p, h); end.copy(root).addScaledVector(d, L); return end;
}

// Transform for a bone modelled along +Z, laid from a to b with its +Y leaning toward `up`.
export function boneMatrix(out, a, b, up, s = 1) {
  Z.subVectors(b, a).normalize(); X.crossVectors(up, Z); if (X.lengthSq() < 1e-8) X.set(1, 0, 0); X.normalize(); Y.crossVectors(Z, X);
  return out.makeBasis(X, Y, Z).scale(p.setScalar(s)).setPosition(a);
}
export function setBone(mesh, a, b, up) { boneMatrix(m, a, b, up); mesh.position.copy(a); mesh.quaternion.setFromRotationMatrix(m); }
