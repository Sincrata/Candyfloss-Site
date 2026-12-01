class Nav extends HTMLElement {
	connectedCallback() {
		this.innerHTML = `
<div class="stripe"></div>

<button id="nav-toggle" aria-label="Toggle navigation"> Menu</button>

<!----------NAV MENU ----------->
<div id="nav-wrapper">
<nav>
	<ul id="button-bar">
		<li id="nav1" class="nav1">
			<div class="dropdown" >
				<a>Information</a>
				<div class="dropdown-content nav1" id="nav1">
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10511.what-is-candyfloss">What is a Candyfloss?</a>
            			      	<a href="https://docs.google.com/document/d/1MLnlv7rogHVP3n2VtQXL5M_xmBK2y3khSGI_oFw5RKU/edit?usp=sharing">Rules and TOS</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss">Toyhou.se World</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/characters">Character Database</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10513.world-map">World Map</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/158096.color-program">Color Picker Program</a>
            			</div>
            		</div>
            	</li> 
		<li id="nav2" class="nav2">
			<div class="dropdown" >
				<a>Your Floss</a>
				<div class="dropdown-content nav2" id="nav2">
            			      	<a href="/inventory.html">Inventory</a>
            			      	<a href="/activities/my-achievements.html">My Achievements</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/88594.candyfloss-discord">Discord Community</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10545.myo-center">MYO Center</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10546.redesign-center">Redesign Your Floss</a>
								<a href="/gallery.html">Community Art Gallery</a>
            			</div>
            		</div>
            	</li> 
		<li id="nav3" class="nav3">
			<div class="dropdown" >
				<a>Activities</a>
				<div class="dropdown-content nav3" id="nav3">
								<a href="/events/chioni-bingo-26.html">Giftbox Bingo Event</a>
            			      	<a href="/activities/achievements.html">Achievements</a>
            			      	<a href="/shops/gachapon.html">Floss Gachapon</a>
            			      	<a href="/activities/shows.html">Show Events</a>
								<a href="/activities/petpet-days.html">Petpet Days</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10513.world-map">Explore Caramella</a>
								<a href="/activities/dollmakers/jawbreaker.html">Jawbreaker Bat Dollmaker</a>	
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/96567.dollmakers">Dollmakers Randomizers Quizzes</a>		      	
            			       	
            			</div>
            		</div>
            	</li> 
		<li id="nav4" class="nav4">
			<div class="dropdown" >
				<a>Shops</a>
				<div class="dropdown-content nav4" id="nav4">
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/bulletins">Adopt a Floss</a>
            			      		<div class="submenu">
              							<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10548.petpet-shop">Petpet Shop <span>&raquo;</span></a>
              							<div class="submenu-content" id="petpet-submenu">
										<a href="/info/petpets/common.html">Common Pets</a>
										<a href="/info/petpets/kappa.html">Kappa Pets</a>
										<a href="/info/petpets/omega.html">Omega Pets</a>
										<a href="/info/petpets/mu.html">Mu Pets</a>
										<a href="/info/petpets/psi.html">Psi Pets</a>
										<a href="/info/petpets/eta.html">Eta Pets</a>
                    					 <a href="/info/petpets/alpha.html">Alpha Pets</a>
										 <a href="/info/petpets/gamma.html">Gamma Pets</a>
										 <a href="/info/petpets/delta.html">Delta Pets</a>
										 <a href="/info/petpets/nu.html">Nu Pets</a>
										 <a href="/info/petpets/chi.html">Chi Pets</a>
										 <a href="/info/petpets/beta.html">Beta Pets</a>
										 <a href="/info/petpets/phi.html">Phi Pets</a>
										 <a href="/info/petpets/zeta.html">Zeta Pets</a>
										 <a href="/info/petpets/theta.html">Theta Pets</a>
										 <a href="/info/petpets/epsilon.html">Epsilon Pets</a>
										 <a href="/info/petpets/rho.html">Rho Pets</a>
										 <a href="/info/petpets/lambda.html">Lambda Pets</a>
										 <a href="/info/petpets/sigma.html">Sigma Pets</a>
										 <a href="/info/petpets/omicron.html">Omicron Pets</a>
										 <a href="/info/petpets/eataf.html">Eataf Pets</a>
										 <a href="/info/petpets/iota.html">Iota Pets</a>
              						    </div>
         						    </div>  
            			      	<a href="/shops/prize-counter.html">Prize Counter</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10547.base-shop">Base Shop</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/86288.bt">Clothing Boutique</a>
            			       	<a href="https://toyhou.se/~forums/20970.community-commissions">Community Commissions</a>
            			</div>
            		</div>
            	</li>  
		<li id="nav5" class="nav5">
			<div class="dropdown" >
				<a>General Traits</a>
				<div class="dropdown-content nav5" id="nav5">
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10533.general-information">General Anatomy</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10540.add-on-traits">Add Ons</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/54962.x">Coat Types</a>
				</div>
            		</div>
            	</li> 
		<li id="nav6"class="nav6">
			<div class="dropdown" >
				<a>Flavors</a>
				<div class="dropdown-content nav6" id="nav6">
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10534.popfloss">Popfloss</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10535.sugarfloss">Sugarfloss</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10538.trufflefloss">Trufflefloss</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10539.peppermintfloss">Peppermintfloss</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/11450.taffyfloss">Taffyfloss</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/27139.x">Brittlefloss</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/47753.sourfloss">Sourfloss</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/70295.honeyfloss">Honeyfloss</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/128716.twww">Twizzlefloss</a>
            			       	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/181919.mallowfloss">Mallowfloss</a>
            			</div>
            		</div>
            	</li> 
		<li id="nav7"class="nav7">
			<div class="dropdown" >
				<a>Clans</a>
				<div class="dropdown-content clan-dropdown nav7" id="nav7">
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10531.kappa-clan">Kappa Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/27140.omega">Omega Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10528.mu-clan">Mu Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10532.psi-clan">Psi Clan</a>
           			      		<a href="https://toyhou.se/~world/53663.the-candyfloss/page/120070.eta">Eta Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10520.alpha-clan">Alpha Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10521.gamma-clan">Gamma Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10525.delta-clan">Delta Clan</a>
           			      		<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10529.nu-clan">Nu Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/70294.chi-clan">Chi Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10522.beta-clan">Beta Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10530.phi-clan">Phi Clan</a>
               			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10526.zeta-clan">Zeta Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10523.theta-clan">Thata Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10524.epsilon-clan">Epsilon Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/11451.rho-clan">Rho Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10589.lambda-clan">Lambda Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/47752.sigma-clan">Sigma Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/128717.xxxxxxxxxxxomi">Omicron Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/160622.eataf-clan">Eataf Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/10527.iota-clan">Iota Clan</a>
            			      	<a href="https://toyhou.se/~world/53663.the-candyfloss/page/181918.miden-clan">Miden Clan</a>
            		         </div>
            		</div>
            	</li> 
        </ul>
</nav>
</div>
<script>
// Toggle whole menu
console.log("Got here");
document.getElementById("nav-toggle").addEventListener("click", () => {
	console.log("Nav button clicked");
    document.getElementById("nav-wrapper").classList.toggle("open");
});

// Toggle dropdowns on mobile
document.querySelectorAll(".dropdown > a").forEach(link => {
    link.addEventListener("click", (e) => {
        // Only do this on mobile
        if (window.innerWidth > 700) return;

        e.preventDefault();
        const dropdown = link.nextElementSibling;
        dropdown.classList.toggle("open");
    });
});
</script>


`;
	}
}
customElements.define('nav-bar', Nav);

const now_nav = new Date();
const options_nav = { timeZone: "America/Chicago" };
var month_nav = new Intl.DateTimeFormat("en-US", { ...options, month: "numeric" }).format(now);
month_nav = Number(month_header) - 1;

function addClass(selector, className) {
	document.querySelectorAll(selector).forEach(el => {
		el.classList.add(className);
	});

}

if (month_header == 9) {
	document.addEventListener("DOMContentLoaded", () => {
		addClass(".nav1", "halloween");
		addClass(".nav2", "halloween");
		addClass(".nav3", "halloween");
		addClass(".nav4", "halloween");
		addClass(".nav5", "halloween");
		addClass(".nav6", "halloween");
		addClass(".nav7", "halloween");
	})
}

