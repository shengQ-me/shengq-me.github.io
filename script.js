const drawing = document.querySelector('figure svg');
for (let n = 0; n < 25; n++) {
  const ring = document.createElementNS(drawing.namespaceURI, 'ellipse');
  ring.setAttribute('cx', 200);
  ring.setAttribute('cy', 200);
  ring.setAttribute('rx', 208 - n * 1.4);
  ring.setAttribute('ry', 124 + n * 2);
  ring.setAttribute('transform', 'rotate(' + (n * 4 - 45) + ' 200 200)');
  drawing.appendChild(ring);
}
