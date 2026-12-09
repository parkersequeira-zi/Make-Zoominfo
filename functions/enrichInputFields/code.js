function enrichInputFields(fields, requiredInput) {
    if (!fields) return

    const fieldMap = new Map();
    fields.forEach(item => {
        // shows only fields to which access is granted
        if (item.accessGranted == 'false') return

        let labelReadable = item.fieldName.slice();
        // split fieldName into readable label
        labelReadable = labelReadable.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^\w/, c => c.toUpperCase());
        // capitalize ID, IP, ZIP words
        labelReadable = labelReadable.replace(/(?<!\w)Id(?!\S)/, 'ID').replace(/(?<!\w)Ip(?!\S)/, 'IP').replace(/(?<!\w)Zip(?!\S)/, 'ZIP')

        fieldMap.set(item.fieldName, {
            "name": item.fieldName,
            "type": iml.resolveType(item),
            "label": labelReadable,
            "help": item.description,
            "rpc": iml.resolveOptions(item)
        });
    });

    if (!requiredInput || requiredInput.length === 0) {
        // If no requiredInput is provided, return all fields without grouping
        return Array.from(fieldMap.values());
    }

    const requiredFields = [];
    requiredInput.forEach(input => {
        if (input === 'help_message') {
            requiredFields.push(iml.returnHelpMessage())
        }
        // only add if the enriched field exists in the map
        if (fieldMap.has(input)) {
            requiredFields.push(fieldMap.get(input));
            // remove from the map to avoid duplicating in optionalFields
            fieldMap.delete(input);
        }
    });

    const optionalFields = Array.from(fieldMap.values());

    const result = [
        {
            "type": "separator",
            "label": "One of the following is required"
        },
        ...requiredFields
    ];

    if (optionalFields.length !== 0) {
        result.push(
            {
                "type": "separator",
                "label": "Optional - Used for data enrichment"
            },
            ...optionalFields
        );
    }

    return result.flat()
}