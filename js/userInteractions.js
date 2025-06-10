export function setupInteraction(camera, domElement, chair, scene) {
  // OrbitControls setup
  const controls = new THREE.OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.2;
  controls.minDistance = 3;
  controls.maxDistance = 10;

  // Raycasting for hover/click detection
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  let hoveredObject = null;

  function onMouseMove(event) {
    // Update mouse position
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    // Check for intersections
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(chair.children);

    // Reset previous hover effect
    if (hoveredObject) {
      hoveredObject.material.emissive.setHex(0x000000);
      hoveredObject.scale.copy(
        hoveredObject.userData.originalScale || new THREE.Vector3(1, 1, 1)
      );
    }

    // Apply hover effect to new object
    if (intersects.length > 0) {
      hoveredObject = intersects[0].object;
      hoveredObject.userData.originalScale = hoveredObject.scale.clone();
      hoveredObject.material.emissive.setHex(0x333333); // Glow effect
      hoveredObject.scale.multiplyScalar(1.03); // Slight scale up
    } else {
      hoveredObject = null;
    }
  }

  function onClick() {
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(chair.children);

    if (intersects.length > 0) {
      const part = intersects[0].object;
      document.getElementById("part-name").textContent = part.userData.name;
      document.getElementById("info-panel").classList.remove("hidden");

      // Highlight pulse effect
      part.material.color.setHex(0x00ff00);
      setTimeout(() => {
        part.material.color.setHex(part.userData.originalColor);
      }, 300);

      // Pause auto-rotation temporarily
      controls.autoRotate = false;
      setTimeout(() => {
        controls.autoRotate = true;
      }, 2000);
    }
  }

  // Event listeners
  window.addEventListener("mousemove", onMouseMove, false);
  window.addEventListener("click", onClick, false);

  return controls;
}
