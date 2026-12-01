const redirects = {
    "/staff-information.html": "/info/staff.html",
    "/staff-information": "/info/staff.html",

    "/gachapon.html": "/shops/gachapon.html",
    "/gachapon": "/shops/gachapon.html",
    "/gachapon-stock.html": "/shops/gachapon-stock.html",
    "/gachapon-stock": "/shops/gachapon-stock.html",

    "/achievements.html": "/activities/achievements.html",
    "/achievements": "/activities/achievements.html",
    "/shows.html": "/activities/shows.html",
    "/shows": "/activities/shows.html",
    "/petpets/petpet-days2.html": "/activities/petpet-days.html",
    "/petpets/petpet-days2": "/activities/petpet-days.html",

    "/kitten-season.html": "/events/kitten-season.html",
    "/kitten-season": "/events/kitten-season.html",

    "/petpets/lambda.html": "/info/petpets/lambda.html",
    "/petpets/lambda": "/info/petpets/lambda.html",
    "/petpets/Lambda.html": "/info/petpets/lambda.html",
    "/petpets/Lambda": "/info/petpets/lambda.html",
    "/petpets/lambda2.html": "/info/petpets/lambda.html",
    "/petpets/lambda2": "/info/petpets/lambda.html",
    "/petpets/alpha.html": "/info/petpets/alpha.html",
    "/petpets/alpha": "/info/petpets/alpha.html",
    "/petpets/eataf.html": "/info/petpets/eataf.html",
    "/petpets/eataf": "/info/petpets/eataf.html",
    "/petpets/phi.html": "/info/petpets/phi.html",
    "/petpets/phi": "/info/petpets/phi.html",
    "/petpets/omicron.html": "/info/petpets/omicron.html",
    "/petpets/omicron": "/info/petpets/omicron.html",

    "/events/chionibingo.html": "/events/chioni-bingo-26.html",
    "/events/chionibingo": "/events/chioni-bingo-26.html",
};

const currentUrl = new URL(window.location.href);

const path = currentUrl.pathname;
const params = currentUrl.searchParams;

for(const key in redirects){
    if(path.endsWith(key)){
        const query = params.toString();
        const target = redirects[key] + (query ? `?${query}` : "");
        window.location.replace(target);
    }
}