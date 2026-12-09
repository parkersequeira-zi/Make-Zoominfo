function formatUsageOutput(array) {
    const output = {}

    array.forEach(item => {
        return output[item.limitType] = {
            ...item
        }
    });

    return output
}