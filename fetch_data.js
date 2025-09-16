async function checkEoL() {
  const vendor = document.getElementById("vendor").value;
  const model = document.getElementById("model").value.toLowerCase();
  const resultBox = document.getElementById("result");

  try {
    const res = await fetch(`data/${vendor}.json`);
    if (!res.ok) throw new Error(`Failed to load ${vendor}.json`);
    const data = await res.json();

    const found = Object.entries(data).find(([key]) =>
      key.toLowerCase().includes(model)
    );

    if (found) {
      const [device, info] = found;
      resultBox.textContent = `✅ ${device}\nSoftware Support: ${info.EOS}\nHardware Support: ${info.EOL}`;
    } else {
      resultBox.textContent = `❌ No match found for "${model}" in ${vendor}.`;
    }
  } catch (err) {
    resultBox.textContent = `⚠️ Error: ${err.message}`;
  }
}
