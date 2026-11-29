
/* CODD FRAME AI — FREE CREATIVE ENGINE */

"use strict";

const CoddFrame = {
  version: "1.0.0",
  projects: [],

  generate(engine, idea, style, projectName) {
    if (!idea || !idea.trim()) {
      return "Please enter your creative idea.";
    }

    const name = projectName || "Untitled Project";

    const engines = {
      "Story Generator": this.story,
      "Character Creator": this.character,
      "Scene & Prompt Builder": this.scenes,
      "Image Engine": this.image,
      "Video Engine": this.video,
      "Voice Engine": this.voice,
      "Sound Engine": this.sound
    };

    const generator = engines[engine] || this.video;

    return generator.call(this, idea.trim(), style, name);
  },

  story(idea, style, name) {
    return `PROJECT: ${name}
STYLE: ${style}

STORY CONCEPT
${idea}

STORY STRUCTURE

1. OPENING
Introduce the main character, world and situation.

2. INCITING INCIDENT
An unexpected event changes the character's life.

3. RISING ACTION
Build tension through obstacles, discoveries and emotional moments.

4. CLIMAX
Create the most powerful and surprising moment.

5. RESOLUTION
Deliver a meaningful ending with an emotional impact.

6. FINAL HOOK
End with a memorable image or unexpected revelation.

WRITING REQUIREMENTS
- Strong visual storytelling
- Natural dialogue
- Emotional character development
- Cinematic scene transitions
- Consistent character behaviour
- Memorable ending

NOTE: This is a structured story-planning output, not an AI-generated story.`;

  },

  character(idea, style, name) {
    return `CHARACTER DESIGN SHEET
PROJECT: ${name}
STYLE: ${style}

CHARACTER CONCEPT:
${idea}

DESIGN DETAILS

1. Character name:
2. Species / Type:
3. Age:
4. Height and body shape:
5. Face and eye details:
6. Skin / Fur / Clothing colours:
7. Clothing and accessories:
8. Personality:
9. Voice and speaking style:
10. Special characteristics:

CONSISTENCY RULES
- Keep the same face in every scene.
- Preserve body proportions.
- Keep clothing and accessories unchanged.
- Maintain the same colour palette.
- Preserve unique identifying features.

MASTER CHARACTER PROMPT:
Create a detailed ${style} character based on: ${idea}.
Maintain identical facial features, proportions, colours and clothing in every shot.`;

  },

  scenes(idea, style, name) {
    return `SCENE BUILDER
PROJECT: ${name}

CONCEPT:
${idea}

SCENE 1 — ESTABLISHING SHOT
Show the environment, atmosphere and location.

SCENE 2 — CHARACTER INTRODUCTION
Introduce the main character with a cinematic camera movement.

SCENE 3 — ACTION
Show the main event with clear physical movement.

SCENE 4 — EMOTIONAL MOMENT
Use close-ups, expressions and meaningful sound.

SCENE 5 — CLIMAX
Create visual tension and dramatic camera movement.

SCENE 6 — ENDING
Deliver the final emotional or surprising moment.

VISUAL STYLE: ${style}

For every scene specify:
- Duration
- Camera angle
- Camera movement
- Lighting
- Environment
- Character action
- Sound effects
- Transition`;

  },

  image(idea, style, name) {
    return `IMAGE GENERATION PROMPT
PROJECT: ${name}

SUBJECT:
${idea}

VISUAL STYLE: ${style}

Create a detailed cinematic image with:
- Professional composition
- Detailed environment
- Natural lighting
- Realistic shadows
- Rich textures
- Depth and perspective
- Carefully controlled colours
- Consistent character appearance

CAMERA:
Choose an appropriate cinematic lens and framing.

QUALITY:
High-detail production artwork.

NEGATIVE GUIDANCE:
Avoid distorted faces, extra limbs, inconsistent clothing and unwanted text.`;

  },

  video(idea, style, name) {
    return `CINEMATIC VIDEO PROMPT
PROJECT: ${name}

CONCEPT:
${idea}

STYLE: ${style}

VIDEO DIRECTION:
- Define the location and atmosphere.
- Maintain character consistency.
- Specify the opening camera shot.
- Describe every physical action.
- Use smooth natural movement.
- Specify camera tracking and framing.
- Describe lighting and shadows.
- Include environmental details.
- Plan sound and music separately.
- Finish with a clear cinematic ending.

CONTINUITY:
Maintain identical characters, clothing, environment and lighting throughout the sequence.

IMPORTANT:
This creates a video prompt. It does not render a video file.`;

  },

  voice(idea, style, name) {
    return `VOICE PRODUCTION SHEET
PROJECT: ${name}

SCRIPT IDEA:
${idea}

VOICE DIRECTION:
- Natural human-like delivery
- Clear pronunciation
- Appropriate emotional expression
- Consistent character voice
- Controlled speaking speed
- Natural pauses

STYLE: ${style}

DIALOGUE:
Prepare narration and character dialogue based on the supplied concept.

AUDIO NOTE:
This engine prepares voice direction and script text. Audio generation requires a separate TTS tool.`;

  },

  sound(idea, style, name) {
    return `SOUND DESIGN SHEET
PROJECT: ${name}

SCENE:
${idea}

SOUND LAYERS

1. AMBIENCE
Environmental background atmosphere.

2. FOLEY
Footsteps, clothing movement and object interactions.

3. ACTION SFX
Sounds connected to character actions.

4. IMPACT
Important dramatic sound moments.

5. BACKGROUND MUSIC
Music matching the emotional tone.

6. TRANSITIONS
Smooth audio transitions between scenes.

STYLE: ${style}

MIXING GUIDANCE:
- Balance dialogue and music.
- Avoid sudden volume changes.
- Use fades between scenes.
- Keep important sound effects clear.

This engine prepares a sound design plan; it does not generate audio files.`;

  },

  save(name, idea, engine, output) {
    const projects = JSON.parse(
      localStorage.getItem("coddProjects") || "[]"
    );

    projects.push({
      id: Date.now(),
      name,
      idea,
      engine,
      output,
      created: new Date().toISOString()
    });

    localStorage.setItem(
      "coddProjects",
      JSON.stringify(projects)
    );

    return true;
  },

  getProjects() {
    return JSON.parse(
      localStorage.getItem("coddProjects") || "[]"
    );
  },

  deleteProject(id) {
    const projects = this.getProjects().filter(
      project => project.id !== id
    );

    localStorage.setItem(
      "coddProjects",
      JSON.stringify(projects)
    );
  }
};

window.CoddFrame = CoddFrame;
