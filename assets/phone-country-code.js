(() => {
  const countries = [
    ["Afghanistan", "93"], ["Albania", "355"], ["Algeria", "213"], ["American Samoa", "1"],
    ["Andorra", "376"], ["Angola", "244"], ["Anguilla", "1"], ["Antigua and Barbuda", "1"],
    ["Argentina", "54"], ["Armenia", "374"], ["Aruba", "297"], ["Australia", "61"],
    ["Austria", "43"], ["Azerbaijan", "994"], ["Bahamas", "1"], ["Bahrain", "973"],
    ["Bangladesh", "880"], ["Barbados", "1"], ["Belarus", "375"], ["Belgium", "32"],
    ["Belize", "501"], ["Benin", "229"], ["Bermuda", "1"], ["Bhutan", "975"],
    ["Bolivia", "591"], ["Bosnia and Herzegovina", "387"], ["Botswana", "267"], ["Brazil", "55"],
    ["British Virgin Islands", "1"], ["Brunei", "673"], ["Bulgaria", "359"], ["Burkina Faso", "226"],
    ["Burundi", "257"], ["Cambodia", "855"], ["Cameroon", "237"], ["Canada", "1"],
    ["Cape Verde", "238"], ["Cayman Islands", "1"], ["Central African Republic", "236"],
    ["Chad", "235"], ["Chile", "56"], ["China", "86"], ["Colombia", "57"],
    ["Comoros", "269"], ["Cook Islands", "682"], ["Costa Rica", "506"], ["Croatia", "385"],
    ["Cuba", "53"], ["Curacao", "599"], ["Cyprus", "357"], ["Czechia", "420"],
    ["Democratic Republic of the Congo", "243"], ["Denmark", "45"], ["Djibouti", "253"],
    ["Dominica", "1"], ["Dominican Republic", "1"], ["Ecuador", "593"], ["Egypt", "20"],
    ["El Salvador", "503"], ["Equatorial Guinea", "240"], ["Eritrea", "291"], ["Estonia", "372"],
    ["Eswatini", "268"], ["Ethiopia", "251"], ["Falkland Islands", "500"], ["Faroe Islands", "298"],
    ["Fiji", "679"], ["Finland", "358"], ["France", "33"], ["French Guiana", "594"],
    ["French Polynesia", "689"], ["Gabon", "241"], ["Gambia", "220"], ["Georgia", "995"],
    ["Germany", "49"], ["Ghana", "233"], ["Gibraltar", "350"], ["Greece", "30"],
    ["Greenland", "299"], ["Grenada", "1"], ["Guadeloupe", "590"], ["Guam", "1"],
    ["Guatemala", "502"], ["Guernsey", "44"], ["Guinea", "224"], ["Guinea-Bissau", "245"],
    ["Guyana", "592"], ["Haiti", "509"], ["Honduras", "504"], ["Hong Kong", "852"],
    ["Hungary", "36"], ["Iceland", "354"], ["India", "91"], ["Indonesia", "62"],
    ["Iran", "98"], ["Iraq", "964"], ["Ireland", "353"], ["Isle of Man", "44"],
    ["Israel", "972"], ["Italy", "39"], ["Ivory Coast", "225"], ["Jamaica", "1"],
    ["Japan", "81"], ["Jersey", "44"], ["Jordan", "962"], ["Kazakhstan", "7"],
    ["Kenya", "254"], ["Kiribati", "686"], ["Kosovo", "383"], ["Kuwait", "965"],
    ["Kyrgyzstan", "996"], ["Laos", "856"], ["Latvia", "371"], ["Lebanon", "961"],
    ["Lesotho", "266"], ["Liberia", "231"], ["Libya", "218"], ["Liechtenstein", "423"],
    ["Lithuania", "370"], ["Luxembourg", "352"], ["Macao", "853"], ["Madagascar", "261"],
    ["Malawi", "265"], ["Malaysia", "60"], ["Maldives", "960"], ["Mali", "223"],
    ["Malta", "356"], ["Marshall Islands", "692"], ["Martinique", "596"], ["Mauritania", "222"],
    ["Mauritius", "230"], ["Mayotte", "262"], ["Mexico", "52"], ["Micronesia", "691"],
    ["Moldova", "373"], ["Monaco", "377"], ["Mongolia", "976"], ["Montenegro", "382"],
    ["Montserrat", "1"], ["Morocco", "212"], ["Mozambique", "258"], ["Myanmar", "95"],
    ["Namibia", "264"], ["Nauru", "674"], ["Nepal", "977"], ["Netherlands", "31"],
    ["New Caledonia", "687"], ["New Zealand", "64"], ["Nicaragua", "505"], ["Niger", "227"],
    ["Nigeria", "234"], ["Niue", "683"], ["North Korea", "850"], ["North Macedonia", "389"],
    ["Northern Mariana Islands", "1"], ["Norway", "47"], ["Oman", "968"], ["Pakistan", "92"],
    ["Palau", "680"], ["Palestine", "970"], ["Panama", "507"], ["Papua New Guinea", "675"],
    ["Paraguay", "595"], ["Peru", "51"], ["Philippines", "63"], ["Poland", "48"],
    ["Portugal", "351"], ["Puerto Rico", "1"], ["Qatar", "974"], ["Republic of the Congo", "242"],
    ["Reunion", "262"], ["Romania", "40"], ["Russia", "7"], ["Rwanda", "250"],
    ["Saint Barthelemy", "590"], ["Saint Helena", "290"], ["Saint Kitts and Nevis", "1"],
    ["Saint Lucia", "1"], ["Saint Martin", "590"], ["Saint Pierre and Miquelon", "508"],
    ["Saint Vincent and the Grenadines", "1"], ["Samoa", "685"], ["San Marino", "378"],
    ["Sao Tome and Principe", "239"], ["Saudi Arabia", "966"], ["Senegal", "221"],
    ["Serbia", "381"], ["Seychelles", "248"], ["Sierra Leone", "232"], ["Singapore", "65"],
    ["Sint Maarten", "1"], ["Slovakia", "421"], ["Slovenia", "386"], ["Solomon Islands", "677"],
    ["Somalia", "252"], ["South Africa", "27"], ["South Korea", "82"], ["South Sudan", "211"],
    ["Spain", "34"], ["Sri Lanka", "94"], ["Sudan", "249"], ["Suriname", "597"],
    ["Sweden", "46"], ["Switzerland", "41"], ["Syria", "963"], ["Taiwan", "886"],
    ["Tajikistan", "992"], ["Tanzania", "255"], ["Thailand", "66"], ["Timor-Leste", "670"],
    ["Togo", "228"], ["Tokelau", "690"], ["Tonga", "676"], ["Trinidad and Tobago", "1"],
    ["Tunisia", "216"], ["Turkey", "90"], ["Turkmenistan", "993"], ["Turks and Caicos Islands", "1"],
    ["Tuvalu", "688"], ["U.S. Virgin Islands", "1"], ["Uganda", "256"], ["Ukraine", "380"],
    ["United Arab Emirates", "971"], ["United Kingdom", "44"], ["United States", "1"],
    ["Uruguay", "598"], ["Uzbekistan", "998"], ["Vanuatu", "678"], ["Vatican City", "39"],
    ["Venezuela", "58"], ["Vietnam", "84"], ["Wallis and Futuna", "681"], ["Western Sahara", "212"],
    ["Yemen", "967"], ["Zambia", "260"], ["Zimbabwe", "263"],
  ];

  const style = document.createElement("style");
  style.textContent = `
    .phone-input-control{display:flex;position:relative;width:100%;min-width:0}
    .phone-country-picker{position:relative;flex:0 0 auto}
    .phone-country-trigger{height:100%;min-height:40px;padding:0 10px;border:1px solid #aab3bc;border-right:0;border-radius:6px 0 0 6px;background:#f7f9fb;color:inherit;font:inherit;white-space:nowrap;cursor:pointer}
    .phone-input-control>input[type=tel]{flex:1;min-width:0;border-top-left-radius:0;border-bottom-left-radius:0}
    .phone-country-menu{position:absolute;z-index:10000;top:calc(100% + 4px);left:0;width:min(280px,80vw);max-height:260px;padding:8px;border:1px solid #aab3bc;border-radius:8px;background:#fff;color:#17212b;box-shadow:0 8px 28px #17212b2b}
    .phone-country-menu[hidden]{display:none}
    .phone-country-search{box-sizing:border-box;width:100%;padding:8px;border:1px solid #aab3bc;border-radius:5px;font:inherit}
    .phone-country-options{max-height:200px;margin:6px 0 0;padding:0;overflow:auto;list-style:none}
    .phone-country-options button{width:100%;padding:7px 8px;border:0;border-radius:4px;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer}
    .phone-country-options button:hover,.phone-country-options button:focus{background:#eaf2f8;outline:none}
    .phone-country-empty{padding:8px;color:#56616b}
  `;
  document.head.append(style);

  const updateValidity = (input, code) => {
    const raw = input.value.trim();
    if (!raw) {
      input.setCustomValidity("");
      return;
    }
    const numberDigits = raw.replace(/\D/g, "");
    const callingCodeDigits = code.replace(/\D/g, "");
    const totalDigits = raw.startsWith("+")
      ? numberDigits
      : raw.startsWith("00")
        ? numberDigits.slice(2)
        : callingCodeDigits + numberDigits;
    input.setCustomValidity(totalDigits.length < 7 || totalDigits.length > 15
      ? "Phone numbers must contain 7-15 digits, including the country code."
      : "");
  };

  const initialize = (input) => {
    if (input.dataset.countryCodePicker === "ready") return;
    input.dataset.countryCodePicker = "ready";
    input.removeAttribute("maxlength");
    input.removeAttribute("pattern");
    input.placeholder = "Phone number";
    input.setAttribute("autocomplete", "tel-national");

    let selected = countries.find(([name]) => name === "India");
    input.dataset.countryCode = selected[1];
    const wrapper = document.createElement("div");
    wrapper.className = "phone-input-control";
    input.parentNode.insertBefore(wrapper, input);
    const picker = document.createElement("div");
    picker.className = "phone-country-picker";
    const trigger = document.createElement("button");
    trigger.className = "phone-country-trigger";
    trigger.type = "button";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    const menu = document.createElement("div");
    menu.className = "phone-country-menu";
    menu.hidden = true;
    const search = document.createElement("input");
    search.className = "phone-country-search";
    search.type = "search";
    search.placeholder = "Search country or code";
    search.setAttribute("aria-label", "Search country or calling code");
    const options = document.createElement("ul");
    options.className = "phone-country-options";
    options.setAttribute("role", "listbox");
    menu.append(search, options);
    picker.append(trigger, menu);
    wrapper.append(picker, input);

    const close = () => {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    };
    const renderOptions = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const matches = countries.filter(([name, code]) =>
        `${name} +${code}`.toLocaleLowerCase().includes(query)
      );
      options.replaceChildren();
      if (!matches.length) {
        const empty = document.createElement("li");
        empty.className = "phone-country-empty";
        empty.textContent = "No countries found.";
        options.append(empty);
        return;
      }
      for (const country of matches) {
        const [name, code] = country;
        const item = document.createElement("li");
        const option = document.createElement("button");
        option.type = "button";
        option.setAttribute("role", "option");
        option.setAttribute("aria-selected", String(country === selected));
        option.textContent = `${name} (+${code})`;
        option.addEventListener("click", () => {
          selected = country;
          input.dataset.countryCode = code;
          updateTrigger();
          updateValidity(input, `+${code}`);
          close();
          trigger.focus();
        });
        item.append(option);
        options.append(item);
      }
    };
    const updateTrigger = () => {
      trigger.textContent = `${selected[0]} +${selected[1]}`;
      trigger.setAttribute("aria-label", `Country calling code: ${selected[0]} +${selected[1]}`);
    };
    updateTrigger();
    renderOptions();

    trigger.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      trigger.setAttribute("aria-expanded", String(open));
      if (open) {
        search.value = "";
        renderOptions();
        search.focus();
      }
    });
    search.addEventListener("input", renderOptions);
    search.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        close();
        trigger.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!picker.contains(event.target)) close();
    });
    input.addEventListener("input", () => updateValidity(input, `+${selected[1]}`));
    updateValidity(input, `+${selected[1]}`);

  };

  window.getPhoneNumberWithCountryCode = (input) => {
    const raw = input.value.trim();
    if (!raw || raw.startsWith("+")) return raw;
    if (raw.startsWith("00")) return `+${raw.slice(2)}`;
    return `+${input.dataset.countryCode || "91"} ${raw}`;
  };

  document.querySelectorAll('input[type="tel"]').forEach(initialize);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches('input[type="tel"]')) initialize(node);
        node.querySelectorAll?.('input[type="tel"]').forEach(initialize);
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
