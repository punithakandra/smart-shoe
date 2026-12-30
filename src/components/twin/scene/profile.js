// Measured from the shoe model: underside height of the footbed and half-width of the bay.
const FOOTBED = [[-0.88, -0.19], [-0.75, -0.218], [-0.55, -0.239], [-0.35, -0.243], [-0.15, -0.255], [0.05, -0.275], [0.25, -0.294], [0.45, -0.288], [0.65, -0.264], [0.85, -0.222]];
const WIDTH = [[-0.86, 0.02], [-0.84, 0.07], [-0.78, 0.125], [-0.62, 0.165], [-0.35, 0.165], [-0.05, 0.19], [0.2, 0.25], [0.42, 0.265], [0.62, 0.215], [0.76, 0.14], [0.83, 0.07], [0.86, 0.02]];

function sample(table, x) {
  if (x <= table[0][0]) return table[0][1];
  for (let i = 1; i < table.length; i += 1) {
    if (x <= table[i][0]) {
      const [x0, y0] = table[i - 1];
      const [x1, y1] = table[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return table[table.length - 1][1];
}

export const footbedY = (x) => sample(FOOTBED, x);
export const bayWidth = (x) => sample(WIDTH, x);