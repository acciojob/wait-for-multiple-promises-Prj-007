const output = document.getElementById("output");

output.innerHTML = `<tr><td colspan="2">Loading...</td></tr>`;

function createPromise() {
  const delay = Math.random() * 2000 + 1000;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(delay / 1000);
    }, delay);
  });
}

const promises = [
  createPromise(),
  createPromise(),
  createPromise()
];

Promise.all(promises).then((results) => {
  output.innerHTML = "";

  results.forEach((time, index) => {
    output.innerHTML += `
      <tr>
        <td>Promise ${index + 1}</td>
        <td>${time.toFixed(3)}</td>
      </tr>
    `;
  });

  const totalTime = Math.max(...results);

  output.innerHTML += `
    <tr>
      <td>Total</td>
      <td>${totalTime.toFixed(3)}</td>
    </tr>
  `;
});