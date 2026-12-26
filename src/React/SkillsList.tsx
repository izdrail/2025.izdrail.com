import { useState } from "react";
import { ChevronDown, Cloud, Monitor, Server } from "lucide-react";

const CategoryIcons = {
  "Software Development": Monitor,
  "Hardware Development": Server,
  "AI Development": Cloud,
} as const;

const SkillsList = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const skills = {
    "Software Development": [
      "enterprise software solutions",
      "e-commerce applications",
      "backend crm's",
    ],
    "Hardware Development": [
      "Development software for devices like micro-controllers using golang and c",
      "Design and develop pcb an electronic schematics.",
      "Lora-wan development application",
      "Voice / Chat communications",
    ],
    "AI Development": [
      "Development Custom LLM",
      "Develop custom agents.",
      "Implement LLM Infrastructure",
      "Custom Ollama server",
    ],
  };

  const toggleItem = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };

  return (
    <>
      <h2 id="expertise-title">Areas of Expertise</h2>
      <ul className="skill-list">
        {Object.entries(skills).map(([category, items], index) => {
          const Icon = CategoryIcons[category as keyof typeof CategoryIcons];
          const expanded = openItem === category;
          const panelId = `expertise-panel-${index}`;
          return (
            <li className="skill" key={category}>
              <button
                className="skill-toggle"
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggleItem(category)}
              >
                <span className="appicon">
                  <Icon aria-hidden="true" />
                </span>
                <strong>{category}</strong>
                <ChevronDown className="skill-chevron" aria-hidden="true" />
              </button>
              <ul id={panelId} className="skill-panel" hidden={!expanded}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </>
  );
};

export default SkillsList;
