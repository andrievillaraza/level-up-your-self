/**
 * displays the main menu and handles journey options.
 */

import { getState, updateState, resetState } from "../core/state.js";
import { saveProgress } from "../core/storage.js";
import { playSound } from "../core/audio.js";
import { openGuide } from "./guide.js";

export function renderMainMenu(container, onStart, onContinue) {
  container.replaceChildren();

  const state = getState();

  const menu = document.createElement("div");
  menu.className = "main-menu";

  const logo = document.createElement("img");
  logo.className = "menu-logo";
  logo.alt = "";
  logo.width = 128;
  logo.height = 128;
  logo.draggable = false;
  logo.src = "./assets/icons/logo.png";

  logo.addEventListener(
    "error",
    () => {
      logo.remove();
    },
    { once: true },
  );

  const title = document.createElement("h1");
  title.textContent = "Level Up Your Self";

  const subtitle = document.createElement("p");
  subtitle.className = "menu-subtitle";
  subtitle.textContent = "A Journey of Self-Discovery";

  const actions = document.createElement("div");
  actions.className = "menu-actions";

  function createButton(label, action) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = label;

    if (label === "Start Journey" || label === "Continue Journey") {
      button.classList.add("button-primary");
    } else if (label === "Restart Journey") {
      button.classList.add("button-danger");
    }

    button.addEventListener("click", () => {
      playSound("click");
      action();
    });

    actions.append(button);
  }

  if (state.journeyStarted) {
    createButton("Continue Journey", () => {
      onContinue();
    });

    createButton("Restart Journey", () => {
      const confirmed = window.confirm(
        "Starting a new journey will erase your saved progress. Do you want to continue?",
      );

      if (confirmed) {
        startNewJourney(onStart);
      }
    });
  } else {
    createButton("Start Journey", () => {
      startNewJourney(onStart);
    });
  }

  createButton("How to Play", openGuide);
  createButton("About Project", showAboutProject);

  menu.append(logo, title, subtitle, actions);

  container.append(menu);
}

function startNewJourney(onStart) {
  const previousState = getState();

  resetState();

  updateState((state) => {
    state.settings = previousState.settings;
  });

  updateState((state) => {
    state.journeyStarted = true;
    state.currentRoom = "opening";
  });

  if (!saveProgress()) {
    updateState((state) => {
      Object.assign(state, previousState);
    });

    window.alert(
      "Unable to start a new journey. Your previous progress has been restored.",
    );

    return;
  }

  onStart();
  openGuide();
}

function showAboutProject() {
  const dialog = document.getElementById("exhibit-dialog");
  const title = document.getElementById("exhibit-title");
  const content = document.getElementById("exhibit-content");

  title.textContent = "About the Project";

  content.replaceChildren();

  const description = document.createElement("p");
  description.textContent = "Level Up Your Self is an interactive Museum of Self-Discovery where visitors explore five galleries focusing on identity, values, culture, purpose, and personal growth.";

  const purpose = document.createElement("p");
  purpose.textContent = "Through research-informed exhibits, activities, and personal reflection, the museum connects abstract ideas to everyday experiences. Your discoveries are recorded in a Self-Discovery Journal and brought together in a personalized Self Map.";

  const course = document.createElement("p");
  course.textContent = "An educational project for GE 1: Understanding the Self.";
  content.append(description, purpose, course);

  const heading = document.createElement("h3");
  heading.textContent = "Research Sources";
  content.append(heading);

  const references = [
  "Material Self",
  "Belk, R. W. (1988). Possessions and the extended self. Journal of Consumer Research, 15(2), 139–168. https://doi.org/10.1086/209154",
  "James, W. (1890). The principles of psychology, Chapter X: The consciousness of self. https://psychclassics.yorku.ca/James/Principles/prin10.htm (also used for Spiritual Self)",
  "Spiritual Self",
  "Puchalski, C. M., Vitillo, R., Hull, S. K., & Reller, N. (2014). Improving the spiritual dimension of whole person care: Reaching national and international consensus. Journal of Palliative Medicine, 17(6), 642–656. https://doi.org/10.1089/jpm.2014.9427",
  "Schwartz, S. H. (2012). An overview of the Schwartz theory of basic values. Online Readings in Psychology and Culture, 2(1). https://scholarworks.gvsu.edu/orpc/vol2/iss1/11/",
  "Filipino Identity",
  "Ang, G. R. (1979). The bayanihan spirit: Dead or alive? Philippine Quarterly of Culture and Society, 7(1/2).",
  "Esguerra, N. A. (2019). Men and women in the tagnawa system of Ilocos (Philippines). Journal Sampurasun: Interdisciplinary Studies for Cultural Heritage, 5(2). https://journal.unpas.ac.id/index.php/sampurasun/article/download/1720/1002",
  "Pe-Pua, R., & Protacio-Marcelino, E. (2000). Sikolohiyang Pilipino (Filipino psychology): A legacy of Virgilio G. Enriquez. Asian Journal of Social Psychology, 3(1), 49–71. https://doi.org/10.1111/1467-839X.00054 (also used for Spiritual Self)",
  "Philippine Statistics Authority. (2023). Ethnicity in the Philippines (2020 Census of Population and Housing) (Reference No. 2023-77). https://psa.gov.ph/node/177050",
  "Reyes, J. (2015). Loób and kapwa: An introduction to a Filipino virtue ethics. Asian Philosophy, 25(2), 148–171. https://doi.org/10.1080/09552367.2015.1043173",
  "VERA Files. (n.d.). The visual delight of the Filipino parol. https://verafiles.org/articles/the-visual-delight-of-the-filipino-parol",
  "Regional Textiles (Map Activity)",
  "Department of Foreign Affairs. (2023, December 6). Philippines' piña handloom weaving inscribed on UNESCO Representative List of the Intangible Cultural Heritage of Humanity. https://dfa.gov.ph/dfa-news/news-from-our-foreign-service-postsupdate/33789-philippines-pina-handloom-weaving-inscribed-on-unesco-representative-list-of-the-intangible-cultural-heritage-of-humanity",
  "Department of Science and Technology - Philippine Textile Research Institute (DOST-PTRI). (n.d.). DOST-PTRI reaffirms commitment to safeguard t'nalak weaving traditions. https://ptri.dost.gov.ph/9-transparency-seal/725-dost-ptri-reaffirms-commitment-to-safeguard-t-nalak-weaving-traditions",
  "National Commission for Culture and the Arts (NCCA). (n.d.-b). Darhata Sawabi. https://ncca.gov.ph/?p=4848",
  "National Commission for Culture and the Arts (NCCA). (n.d.-c). Lang Dulay. https://ncca.gov.ph/?p=4831",
  "National Commission for Culture and the Arts (NCCA). (n.d.-d). Magdalena Gamayo. https://ncca.gov.ph/?p=4863",
  "Pasilan, E. F. C. (n.d.). Ambalang Ausalin. National Commission for Culture and the Arts. https://ncca.gov.ph/?p=15419",
  "Philippine Commission on Women. (2013, March). Weaving progress for the Miag-ao hablon industry: Gender-responsive value chain analysis of hablon weaves in Miag-ao, Iloilo. https://library.pcw.gov.ph/wp-content/uploads/2020/12/PCW-GREAT-Women-Project-Weaving-Progress-for-the-Miag-ao-Hablon-Industry-Gender-Responsive-Value-Chain-Analysis-of-Hablon-Weaves-in-Miag-ao-Iloilo-March-2013.pdf",
  "Tatler Asia. (n.d.). Weaving the threads of Filipino heritage. https://www.tatlerasia.com/culture/arts/weaving-the-threads-of-filipino-heritage",
  "UNESCO. (2023). Aklan piña handloom weaving. Intangible Cultural Heritage. https://ich.unesco.org/en/RL/aklan-pina-handloom-weaving-01564",
  "Meaning of Life",
  "Martela, F., & Steger, M. F. (2016). The three meanings of meaning in life: Distinguishing coherence, purpose, and significance. The Journal of Positive Psychology, 11(5), 531–545. https://doi.org/10.1080/17439760.2015.1137623",
  "Steger, M. F., Oishi, S., & Kashdan, T. B. (2009). Meaning in life across the life span: Levels and correlates of meaning in life from emerging adulthood to older adulthood. The Journal of Positive Psychology, 4(1), 43–52. https://doi.org/10.1080/17439760802303127",
  "Personal Development",
  "Doran, G. T. (1981). There's a S.M.A.R.T. way to write management's goals and objectives. Management Review, 70(11), 35–36.",
  "Locke, E. A., & Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9), 705–717. https://doi.org/10.1037/0003-066X.57.9.705",
  "Yeager, D. S., & Dweck, C. S. (2012). Mindsets that promote resilience: When students believe that personal characteristics can be developed. Educational Psychologist, 47(4), 302–314. https://doi.org/10.1080/00461520.2012.722805",
  "General Institutional Websites",
  "Commission on Higher Education (CHED). (n.d.). Official website and higher education resources. https://ched.gov.ph/",
  "National Commission for Culture and the Arts (NCCA). (n.d.-a). Official website and Philippine culture and arts resources. https://ncca.gov.ph/"
];

  for (const reference of references) {
    const url = reference.match(/https?:\/\/[^\s]+/);
    if (!url && !/\(\d{4}|\(n\.d/.test(reference)) {
      const section = document.createElement("h4");
      section.textContent = reference;
      content.append(section);
      continue;
    }
    const paragraph = document.createElement("p");
    if (url) {
      paragraph.append(document.createTextNode(reference.slice(0, url.index)));
      const link = document.createElement("a");
      link.href = url[0];
      link.textContent = "Read source";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      paragraph.append(link, document.createTextNode(reference.slice(url.index + url[0].length)));
    } else {
      paragraph.textContent = reference;
    }
    content.append(paragraph);
  }

  if (!dialog.open) {
    dialog.showModal();
  }
}
