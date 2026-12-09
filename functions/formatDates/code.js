function formatDates(array) {
	return array.map(item => {
		if(item.lastUpdatedDateAfter !== null && item.lastUpdatedDateAfter !== undefined) {
			item.lastUpdatedDateAfter = iml.formatDate(item.lastUpdatedDateAfter, 'YYYY-MM-DD')
		}
		if(item.validDateAfter !== null && item.validDateAfter !== undefined) {
			item.validDateAfter = iml.formatDate(item.validDateAfter, 'YYYY-MM-DD')
		}
		return item
	})
}