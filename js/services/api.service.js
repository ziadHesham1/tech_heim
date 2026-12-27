var baseurl = 'https://dummyjson.com'

export async function request(endpoint) {
    const response = await fetch(`${baseurl}/${endpoint}`);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
}

