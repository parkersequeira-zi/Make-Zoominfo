function splitStatesOnGroups(options) {
    const groupedCountries = {};

    options.forEach(option => {
        const [country] = option.Id.split('.');
        
        if (!groupedCountries[country]) {
            groupedCountries[country] = {
                label: country.toUpperCase(),
                options: []
            };
        }
        groupedCountries[country].options.push({
            label: option.Name,
            value: option.Id
        });
    });

    return Object.values(groupedCountries);
}