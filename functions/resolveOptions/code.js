function resolveOptions(item) {
	if(item.fieldName === 'personId') {
		return {
			"label": "ID Finder",
			"url": "rpc://personId",
			"parameters": [
				{
					"type": "html",
					"label": "<div style='color: #205671; background: #E8F6FF; border-radius: 5px; padding: 12px 16px 12px 16px; font-size: 12px;'>If you don't see the result you're looking for, try more specific search criteria.</div>"
				},
				{
					"name": "fullName",
					"type": "text",
					"label": "Full Name",
					"required": true,
					"help": "Contact full name to perform a search."
				}
			]
		}
	}
	if(item.fieldName === 'companyId') {
		return {
			"label": "ID Finder",
			"url": "rpc://companyId",
			"parameters": [
				{
					"type": "html",
					"label": "<div style='color: #205671; background: #E8F6FF; border-radius: 5px; padding: 12px 16px 12px 16px; font-size: 12px;'>If you don't see the result you're looking for, try more specific search criteria.</div>"
				},
				{
					"name": "companyName",
					"type": "text",
					"label": "Company Name",
					"required": true,
					"help": "Company name to perform a search."
				}
			]
		}
	}
	return undefined
}