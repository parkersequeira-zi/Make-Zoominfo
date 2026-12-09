function formatOutput(body) {
	if (!body) return

	const dateRegex = new RegExp('Date(?=[A-Z]|$)', 'gm')

	for (const [key, value] of Object.entries(body)) {

		// Formats date values
		if (dateRegex.test(key)) {
			body[key] = new Date(value)
		}

		// Handling nested objects
		if (typeof value === 'object' && value !== null) {
            formatOutput(value);
        }
	};
		
	return body
}