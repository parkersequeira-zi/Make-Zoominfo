function defineRequiredInput(object) {
    if (!object) return

    let requiredInput;
    const contactRequired = ['help_message', 'personId', 'emailAddress', 'hashedEmail', 'phone', 'fullName', 'firstName', 'lastName', 'companyId', 'companyName'];
    const companyRequired = ['companyId', 'companyWebsite', 'companyName', 'ipAddress'];
    const scoopRequired = ['companyId', 'companyWebsite', 'companyName'];

    switch (object) {
        case 'contact':
            requiredInput = contactRequired;
            break;
        case 'company':
            requiredInput = companyRequired;
            break;
        case 'scoop':
            requiredInput = scoopRequired;
            break;

    }

    return requiredInput;

}