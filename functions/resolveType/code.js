function resolveType(item) {

	if(item.fieldName === 'emailAddress') return 'email'
	if(item.fieldName === 'externalURL') return 'url'
	if(item.fieldName === 'lastUpdatedDateAfter' || item.fieldName === 'validDateAfter') return 'date'
	if(item.fieldName === 'contactAccuracyScoreMin') return 'uinteger'
	
	return 'text'
}