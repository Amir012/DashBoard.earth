export const imageUrlToBase64 = async (url: string):Promise<string> => {
    const response = await fetch(url);
    let blob = await response.blob()

    return new Promise(resolve => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
            const base64data = reader.result?.toString();
            const split = base64data?.split(',');
            if (split && split?.length > 1) {
                const base64Content = base64data?.split(',')[1];
                const result = `data:image/png;base64,${base64Content}`;
                resolve(result);
            }

            resolve('');
        };
    });
}
