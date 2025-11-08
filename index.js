
const path = [
    {
        slug: "loja-alfa-teste",
        id: 'br.com.solarius'
    }
]

function openDeferredDeepLink() {
    const urlParams = new URLSearchParams(window.location.search);
    const companySlug = urlParams.get('company_slug');

    const findID = path.find(item => item.slug === companySlug);

    let basePlayStoreUrl = `https://play.google.com/store/apps/details?id=${findID.id}`;

    const isAndroid = /Android/i.test(navigator.userAgent);

    if (isAndroid) {
        window.location = `${basePlayStoreUrl}`;
    }
}

window.onload = openDeferredDeepLink;