const bitDisplay = [
    document.getElementById("bit3"),
    document.getElementById("bit2"),
    document.getElementById("bit1"),
    document.getElementById("bit0")
  ];
  
  const voltageLabel = document.getElementById("voltageLabel");
  const canvas = document.getElementById("voltageGraph");
  const ctx = canvas.getContext("2d");
  
  let voltages = [];
  
  function updateDAC() {
    const input = document.getElementById("binaryInput").value.trim();
  
    // Validate input
    if (!/^[01]{1,4}$/.test(input)) {
      alert("Please enter a valid 4-bit binary number.");
      return;
    }
  
    const padded = input.padStart(4, '0');
    let decimal = parseInt(padded, 2);
    let voltage = (decimal / 15 * 5).toFixed(2); // 4-bit DAC: 0 to 15 => 0V to 5V
  
    // Update display
    for (let i = 0; i < 4; i++) {
      const bitValue = padded[i];
      bitDisplay[i].textContent = bitValue;
      if (bitValue === "1") {
        bitDisplay[i].classList.add("on");
      } else {
        bitDisplay[i].classList.remove("on");
      }
    }
  
    voltageLabel.textContent = `Voltage: ${voltage} V`;
  
    // Update graph
    voltages.push(parseFloat(voltage));
    if (voltages.length > 50) voltages.shift(); // keep graph short
    drawGraph();
  }
  
  function drawGraph() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - voltages[0] * 40);
  
    for (let i = 1; i < voltages.length; i++) {
      let x = (canvas.width / 50) * i;
      let y = canvas.height - voltages[i] * 40;
      ctx.lineTo(x, y);
    }
  
    ctx.strokeStyle = "#0074D9";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  