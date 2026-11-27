const output = document.getElementById("output");

// Show Loading row initially
output.innerHTML = `<tr><td colspan="2">Loading...</td></tr>`;

function createPromise() {
  const delay = Math.random() * 2000 + 1000;
  const start = Date.now();

  return new Promise((resolve) => {
    setTimeout(() => {
      const timeTaken = (Date.now() - start) / 1000;
      resolve(timeTaken);
    }, delay);
  });
}

const startTime = Date.now();

const promises = [
  createPromise(),
  createPromise(),
  createPromise()
];

Promise.all(promises).then((results) => {
  const totalTime = (Date.now() - startTime) / 1000;

  output.innerHTML = "";

  results.forEach((time, index) => {
    output.innerHTML += `
      <tr>
        <td>Promise ${index + 1}</td>
        <td>${time.toFixed(3)}</td>
      </tr>
    `;
  });

  output.innerHTML += `
    <tr>
      <td>Total</td>
      <td>${totalTime.toFixed(3)}</td>
    </tr>
  `;
});