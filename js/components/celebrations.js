/** displays the artifact collection animation. */

export async function animateArtifactReveal(artifact) {
  if (!artifact?.image) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const museum = document.getElementById("museum");

  const slot = document.querySelector(
    `[data-artifact-id="${artifact.id}"]`,
  );

  if (!slot || museum.hidden) return;

  const overlay = document.createElement("div");
  overlay.className = "artifact-flight-overlay";
  overlay.setAttribute("role", "status");

  const image = document.createElement("img");
  image.className = "artifact-flight-image";
  image.src = artifact.image;
  image.alt = "";

  const name = document.createElement("h2");
  name.className = "artifact-flight-name";
  name.textContent = artifact.name;

  const originalInert = museum.inert;

  try {
    await image.decode();

    museum.inert = true;

    overlay.append(image, name);
    document.body.append(overlay);

    await overlay.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      {
        duration: 250,
        fill: "both",
      },
    ).finished;

    await new Promise((resolve) => setTimeout(resolve, 650));

    const start = image.getBoundingClientRect();
    const target = slot.getBoundingClientRect();

    const x =
      target.left + target.width / 2 -
      (start.left + start.width / 2);

    const y =
      target.top + target.height / 2 -
      (start.top + start.height / 2);

    const scale = Math.min(
      target.width / start.width,
      target.height / start.height,
    );

    name.style.visibility = "hidden";

    overlay.animate(
      [
        { backgroundColor: "rgba(15, 10, 8, 0.65)" },
        { backgroundColor: "transparent" },
      ],
      {
        duration: 750,
        fill: "forwards",
      },
    );

    await image.animate(
      [
        {
          transform: "translate(0, 0) scale(1)",
        },
        {
          transform: `translate(${x}px, ${y}px) scale(${scale})`,
        },
      ],
      {
        duration: 750,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      },
    ).finished;
  } finally {
    overlay.remove();
    museum.inert = originalInert;
  }
}