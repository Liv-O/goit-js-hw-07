const inpName = document.querySelector('#name-input');
const nameOut = document.querySelector('#name-output');

inpName.addEventListener('input', handleInput);

function handleInput(event) {
	const text = event.target.value.trim();
	// if (text !== '') {
	// 	nameOut.textContent = text;
	// } else {
	// 	nameOut.textContent = 'Anonymous';
	// }
	nameOut.textContent = text !== '' ? text : 'Anonymous';
}
