document.addEventListener("DOMContentLoaded", function () {
	const ctx = document.getElementById('myChart').getContext('2d');
	const sendEmailButton = document.getElementById('sendEmail');

	// Function to collect income and expense data from input fields
	function getChartData() {
		const months = [
			'January', 'February', 'March', 'April', 'May', 'June',
			'July', 'August', 'September', 'October', 'November', 'December'
		];
		const incomeData = [];
		const expenseData = [];

		months.forEach((month) => {
			// Find the label element with the matching text
			const labelElement = Array.from(document.querySelectorAll('label')).find(label => label.textContent.trim() === month);

			if (labelElement) {
				// Find the parent container of the label
				const parentElement = labelElement.parentElement;

				// Find the income and expense input fields within the parent container
				const incomeInput = parentElement.querySelector("input[aria-label='Income']");
				const expenseInput = parentElement.querySelector("input[aria-label='Expenses']");

				// Push the values into the respective arrays
				incomeData.push(Number(incomeInput?.value) || 0); // Default to 0 if input is empty or not found
				expenseData.push(Number(expenseInput?.value) || 0);
			}
		});

		return { months, incomeData, expenseData };
	}

	// Initialize the chart
	const myChart = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: [],
			datasets: [
				{
					label: 'Income',
					data: [],
					backgroundColor: 'rgba(75, 192, 192, 0.2)',
					borderColor: 'rgba(75, 192, 192, 1)',
					borderWidth: 1
				},
				{
					label: 'Expenses',
					data: [],
					backgroundColor: 'rgba(255, 99, 132, 0.2)',
					borderColor: 'rgba(255, 99, 132, 1)',
					borderWidth: 1
				}
			]
		},
		options: {
			responsive: true,
			scales: {
				y: {
					beginAtZero: true
				}
			}
		}
	});

	// Update chart data when the "Chart" tab is shown
	document.querySelector('#chart-tab').addEventListener('shown.bs.tab', function () {
		const { months, incomeData, expenseData } = getChartData();

		// Update chart data
		myChart.data.labels = months;
		myChart.data.datasets[0].data = incomeData;
		myChart.data.datasets[1].data = expenseData;
		myChart.update();
	});

	// download chart as image
	document.getElementById('downloadChart').addEventListener('click', function () {
		const canvas = document.createElement('canvas');
		const ctx = canvas.getContext('2d');

		// Set canvas dimensions to match the chart
		canvas.width = myChart.width;
		canvas.height = myChart.height;

		// Fill the canvas with a white background
		ctx.fillStyle = 'white';
		ctx.fillRect(0, 0, canvas.width, canvas.height);

		// Draw the chart onto the canvas
		ctx.drawImage(myChart.canvas, 0, 0);

		// Convert the canvas to a Base64 image
		const link = document.createElement('a');
		link.href = canvas.toDataURL('image/png');
		link.download = 'chart.png';

		// Trigger the download
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	});


	sendEmailButton.addEventListener('click', async () => {
		const email = document.getElementById('email').value.trim();
		if (!email) return alert('Email is required.');

		const subject = 'Bucks2Bar Chart';
		const body = 'Please find the chart attached.';

		// Convert chart to Base64 image
		const chartCanvas = document.getElementById('myChart');
		const chartImage = chartCanvas.toDataURL('image/png');

		try {
			const response = await fetch('http://localhost:3000/send-email', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, subject, body, chartImage }),
			});

			const result = await response.json();
			if (response.ok) {
				alert('Email sent successfully!');
			} else {
				alert(`Error: ${result.error}`);
			}
		} catch (error) {
			console.error(error);
			alert('Failed to send email.');
		}
	});
});

// function to valiadate a strong password
function validatePassword(password) {
	const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
	return strongPasswordRegex.test(password);
}

module.exports = { validatePassword };