export const formatProductName = (name) =>{
    const parts = name.split('##');

    if (parts.length === 2) {
        return `[${parts[0]}] ${parts[1]}`;
    }

    return name;
}

