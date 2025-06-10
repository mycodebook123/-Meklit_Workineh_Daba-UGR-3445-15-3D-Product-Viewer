export function createChair(scene) {
  const chair = new THREE.Group();
  const parts = [
    // Seat
    {
      name: "Seat",
      color: 0x8b4513,
      size: [3, 0.2, 2],
      pos: [0, 0, 0],
      roughness: 0.7,
    },
    // Legs
    {
      name: "Front Left Leg",
      color: 0x654321,
      size: [0.2, 1.5, 0.2],
      pos: [-1.4, -0.75, 0.9],
    },
    {
      name: "Front Right Leg",
      color: 0x654321,
      size: [0.2, 1.5, 0.2],
      pos: [1.4, -0.75, 0.9],
    },
    {
      name: "Back Left Leg",
      color: 0x654321,
      size: [0.2, 1.5, 0.2],
      pos: [-1.4, -0.75, -0.9],
    },
    {
      name: "Back Right Leg",
      color: 0x654321,
      size: [0.2, 1.5, 0.2],
      pos: [1.4, -0.75, -0.9],
    },
    // Backrest
    { name: "Backrest", color: 0xa0522d, size: [3, 2, 0.2], pos: [0, 1, -1] },
    // Armrests
    {
      name: "Left Armrest",
      color: 0xa0522d,
      size: [0.2, 0.5, 1.2],
      pos: [-1.6, 0.5, 0],
    },
    {
      name: "Right Armrest",
      color: 0xa0522d,
      size: [0.2, 0.5, 1.2],
      pos: [1.6, 0.5, 0],
    },
    // Cushions
    {
      name: "Seat Cushion",
      color: 0xcd5c5c,
      size: [2.8, 0.3, 1.8],
      pos: [0, 0.15, 0.2],
      roughness: 0.3,
    },
    {
      name: "Back Cushion",
      color: 0xcd5c5c,
      size: [2.8, 1.8, 0.3],
      pos: [0, 1, -0.7],
      roughness: 0.3,
    },
  ];

  parts.forEach((part) => {
    const geometry = new THREE.BoxGeometry(...part.size);
    const material = new THREE.MeshStandardMaterial({
      color: part.color,
      roughness: part.roughness || 0.4,
      metalness: 0.1,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...part.pos);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
      name: part.name,
      originalColor: part.color,
    };

    chair.add(mesh);
  });

  scene.add(chair);
  return chair;
}
