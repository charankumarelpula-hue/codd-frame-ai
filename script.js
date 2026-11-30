
/* CODD FRAME AI — FREE CREATIVE ENGINE */

"use strict";

const CoddFrame = {
  version: "1.1.0",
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


/* Main CODD FRAME Studio application */

function val(id){return document.getElementById(id).value.trim()}
function put(id,text){document.getElementById(id).textContent=text}
function copy(id){
 var text=document.getElementById(id).textContent;
 if(!text || text.indexOf("will appear here")>=0){alert("First generate the content.");return}
 if(navigator.clipboard && window.isSecureContext){
  navigator.clipboard.writeText(text).then(function(){alert("Copied successfully!")}).catch(function(){fallbackCopy(text)});
 }else{fallbackCopy(text)}
}
function fallbackCopy(text){
 var t=document.createElement("textarea");t.value=text;document.body.appendChild(t);t.select();
 try{document.execCommand("copy");alert("Copied successfully!")}catch(e){alert("Please select and copy the text manually.")}
 document.body.removeChild(t);
}
function makeStory(){
 var name=val("storyName");
 if(!name){alert("Enter a story name first.");return}
 var idea=val("storyIdea");
 var genre=val("genre"),duration=val("duration"),language=val("language"),format=val("format");
 var start,conflict,turn,end;
 if(genre==="Comedy"){
  start=name+" tries to solve a simple problem, but everything goes hilariously wrong.";
  conflict="A series of unexpected misunderstandings creates an even bigger mess.";
  turn="Just when things seem impossible, an accidental discovery changes everything.";
  end="The chaos ends with an unexpected laugh and a heartwarming surprise.";
 }else if(genre==="Horror" || genre==="Thriller"){
  start=name+" discovers something strange in a place everyone else avoids.";
  conflict="A mysterious presence begins following every move, and the truth becomes more frightening.";
  turn="A hidden clue reveals that the danger is much closer than anyone imagined.";
  end="One final revelation changes the meaning of everything that happened.";
 }else if(genre==="Adventure" || genre==="Fantasy"){
  start=name+" discovers a secret that opens the door to an unknown world.";
  conflict="A dangerous journey tests courage, friendship and determination.";
  turn="An unexpected ally reveals the secret power needed to face the challenge.";
  end="A brave final decision saves the day, but a new mystery remains.";
 }else if(genre==="Animal Story"){
  start=name+" is a small animal living in a beautiful but unpredictable world.";
  conflict="A sudden danger threatens the forest, and nobody knows how to stop it.";
  turn="A surprising act of kindness brings unlikely friends together.";
  end="The friends discover that courage and teamwork can change everything.";
 }else{
  start=name+" begins an ordinary day with a dream that seems impossible to achieve.";
  conflict="An unexpected event changes everything, bringing loss, doubt and a difficult choice.";
  turn="At the lowest moment, a small discovery reveals a new way forward.";
  end="A powerful final decision brings an emotional ending and a memorable lesson.";
 }
 var story="TITLE: "+name+"\nGENRE: "+genre+"\nDURATION: "+duration+"\nFORMAT: "+format+"\n\nOPENING:\n"+start+"\n\nSTORY IDEA:\n"+(idea||"The story follows "+name+" through an unexpected journey.")+"\n\nTHE CONFLICT:\n"+conflict+"\n\nTHE BIG TURN:\n"+turn+"\n\nENDING:\n"+end+"\n\nCINEMATIC DIRECTION:\nUse expressive character acting, natural movement, detailed environments, cinematic lighting, emotional close-ups, carefully paced camera movements and connected sound design. Maintain consistent character appearance in every scene.\n\nFINAL NOTE:\nBuild suspense gradually. Let actions and expressions tell the story. Make the ending emotionally satisfying and memorable.";
 if(language==="Telugu")story="శీర్షిక: "+name+"\nజానర్: "+genre+"\nనిడివి: "+duration+"\n\nప్రారంభం:\n"+start+"\n\nకథా ఆలోచన:\n"+(idea||name+" చుట్టూ జరిగే ఒక ఆసక్తికరమైన ప్రయాణం.")+"\n\nసమస్య:\n"+conflict+"\n\nమలుపు:\n"+turn+"\n\nముగింపు:\n"+end+"\n\nసినిమాటిక్ సూచనలు:\nప్రతి సీన్‌లో పాత్రల రూపం ఒకేలా ఉంచాలి. సహజమైన కదలికలు, భావోద్వేగాలు, సినిమాటిక్ లైటింగ్, కెమెరా కదలికలు, సౌండ్ ఎఫెక్ట్స్ ఉపయోగించాలి.";
 put("storyOutput",story);
 document.getElementById("sceneStory").value=story;
 document.getElementById("videoStory").value=story;
 document.getElementById("projectName").value=name;
 document.getElementById("projectStory").value=story;
}
function splitScenes(text){
 return text.replace(/\n+/g," ").match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[text];
}
function makeScenes(){
 var story=val("sceneStory");if(!story){alert("Paste a story first.");return}
 var parts=splitScenes(story),camera=val("sceneCamera"),out="CINEMATIC SCENE BREAKDOWN\n\n";
 var angles=["Wide Establishing Shot","Medium Tracking Shot","Close-Up","Low Angle Shot","Over The Shoulder Shot","Extreme Close-Up"];
 for(var i=0;i<parts.length;i++){
  out+="SCENE "+(i+1)+"\nAction: "+parts[i].trim()+"\nCamera: "+(camera==="Automatic Cinematic Variety"?angles[i%angles.length]:camera)+"\nVisual: Cinematic composition, detailed environment, natural character movement, expressive acting.\nLighting: Atmospheric cinematic lighting.\nSound: Scene-matched ambience and subtle sound effects.\nTransition: Smooth cinematic cut.\n\n";
 }
 put("sceneOutput",out);
}
function makeCharacter(){
 var n=val("charName"),d=val("charDetails");if(!n||!d){alert("Enter character name and appearance.");return}
 put("charOutput","CHARACTER MASTER PROMPT\n\nName: "+n+"\nAppearance: "+d+"\nStyle: "+val("charStyle")+"\n\nCONSISTENCY RULES:\nKeep exactly the same face, body proportions, colors, clothing, accessories, eye color and identifying features in every scene. Do not redesign or alter the character. Maintain consistent proportions and recognizable expressions from every camera angle.\n\nRENDERING:\nHigh-quality cinematic lighting, detailed textures, natural movement, believable expressions, polished composition and professional animation quality.");
}
function makeCinematic(){
 var s=val("cinScene");if(!s){alert("Describe your scene first.");return}
 put("cinOutput","CINEMATIC SCENE PROMPT\n\nScene: "+s+"\nCamera Angle: "+val("cinCamera")+"\nCamera Movement: "+val("cinMove")+"\nLighting: "+val("cinLight")+"\n\nVisual Direction: Carefully composed cinematic frame, realistic depth, detailed environment, natural character motion, strong visual storytelling, professional color grading and smooth camera movement.\n\nSound Direction: Layered environment ambience, scene-matched Foley and emotional background score.");
}
function toggleSoundMode(){
 var mode=val("soundMode"),panel=document.getElementById("soundManualOptions");
 if(panel)panel.style.display=mode==="manual"?"block":"none";
}
function soundDirection(scene,index,mode){
 var t=scene.toLowerCase(),camera,movement,ambience,foley,sfx,music,edit;
 if(/run|running|chase|fight|attack|jump|escape|falls|crash|battle|explosion/.test(t)){
  camera="Low Angle / Dynamic Tracking Shot";movement="Fast Tracking with brief handheld energy";ambience="Energetic location ambience";foley="Fast footsteps, body movement and object contact";sfx="Whooshes, impacts and action hits synchronized to movement";music="Driving action rhythm with rising percussion";edit="Fast action cuts matched to movement";
 }else if(/sad|cry|tears|goodbye|loss|heart|love|hug|emotional|dies|remember/.test(t)){
  camera="Emotional Close-Up";movement="Very Slow Push-In";ambience="Soft natural room or outdoor tone";foley="Gentle breathing, clothing movement and subtle touch sounds";sfx="Soft accent only at the emotional beat";music="Warm piano and gentle strings, leaving space for dialogue";edit="Longer holds and gentle dissolves";
 }else if(/mystery|mysterious|shadow|strange|secret|dark|danger|fear|scary|monster|unknown|suspense/.test(t)){
  camera="Wide Suspense Shot followed by Close-Up";movement="Slow Push-In or cautious POV movement";ambience="Low wind, distant environmental tone and quiet atmosphere";foley="Careful footsteps, breathing and small object movement";sfx="Subtle low boom, eerie sting or sudden reveal accent";music="Sparse suspense drones that gradually build";edit="Slow build, brief pause before reveal, then a clean cut";
 }else if(/door|opens|opening|reveals|finds|discovers|looks|sees|appears/.test(t)){
  camera="Over-The-Shoulder into Reveal Close-Up";movement="Slow Dolly-In, then gentle Pan to the reveal";ambience="Location ambience with a slight drop in background before reveal";foley="Door hinge, handle, footsteps and object handling";sfx="Soft reveal sting exactly when the subject appears";music="Curious, restrained tones that rise at the discovery";edit="Hold the reveal for a moment, then cut to reaction";
 }else if(/talk|says|asks|answers|speaks|conversation|whispers/.test(t)){
  camera="Medium Two-Shot with Over-The-Shoulder Close-Ups";movement="Gentle alternating pans or static dialogue coverage";ambience="Quiet location tone";foley="Clothing and small character movements";sfx="Keep effects minimal under speech";music="Low-volume emotional underscore";edit="Cut on dialogue and reactions, preserve pauses";
 }else if(/forest|river|rain|water|wind|village|sunrise|sunset|walk|birds|flies/.test(t)){
  camera="Wide Establishing Shot then Medium Tracking Shot";movement="Smooth Pan or Tracking Movement";ambience="Nature sounds matched to the setting: wind, birds, water or rain";foley="Footsteps, leaves, grass and nearby object movement";sfx="Natural accents only when visible action needs emphasis";music="Light atmospheric score matching the mood";edit="Smooth continuity cuts with gentle scene transitions";
 }else{
  camera=index%3===0?"Wide Establishing Shot":index%3===1?"Medium Shot":"Character Close-Up";movement=index%2===0?"Slow Tracking Shot":"Gentle Push-In";ambience="Natural background ambience matching the location";foley="Footsteps, clothing and object interaction where visible";sfx="Subtle synchronized accent for important actions";music="Story-matched cinematic score with a gentle emotional build";edit="Clean continuity cut with a short sound bridge";
 }
 if(mode==="manual"){
  var ca=val("soundCamera"),mv=val("soundMovement"),sm=val("soundMood"),ed=val("soundEdit");
  if(ca!=="Automatic Cinematic Variety")camera=ca;
  if(mv!=="Story-based Smooth Movement")movement=mv;
  if(sm!=="Match the Story Emotion")music=sm+" background score";
  if(ed!=="Story-based Editing")edit=ed;
 }
 return "SCENE "+(index+1)+": "+scene.trim()+"\nCAMERA ANGLE: "+camera+"\nCAMERA MOVEMENT: "+movement+"\nAMBIENCE: "+ambience+"\nFOLEY: "+foley+"\nSOUND EFFECTS: "+sfx+"\nBACKGROUND MUSIC: "+music+"\nEDITING & TRANSITION: "+edit+"\n";
}
function makeSound(){
 var s=val("soundScene");if(!s){alert("Paste your story first.");return}
 var mode=val("soundMode")||"automatic",parts=splitScenes(s),out="CODD FRAME — STORY-BASED SOUND & CAMERA PLAN\n";
 out+="MODE: "+(mode==="automatic"?"AUTOMATIC STORY MATCH":"MANUAL CUSTOM SETTINGS")+"\nTOTAL SCENES: "+parts.length+"\n\n";
 for(var i=0;i<parts.length;i++)out+=soundDirection(parts[i],i,mode)+"\n";
 out+="FINAL MIX & CONTINUITY\nKeep dialogue clear, synchronize every sound to visible action, maintain consistent character sound cues, balance music below dialogue and use matching ambience across connected scenes. Camera movement must follow the story action rather than change randomly.\n\nNOTE: This creates a production plan and prompts; it does not render video or generate audio files.";
 put("soundOutput",out);
}

function makeVideoPlan(){
 var s=val("videoStory");if(!s){alert("Paste a story first.");return}
 var parts=splitScenes(s),out="AUTOMATIC VIDEO PRODUCTION PLAN\n\nFormat: "+val("videoRatio")+"\nCamera Direction: "+val("videoCamera")+"\n\n";
 for(var i=0;i<parts.length;i++){
  out+="SCENE "+(i+1)+": "+parts[i].trim()+"\nVisual: Cinematic scene with consistent characters and environment.\nCamera: "+val("videoCamera")+", varied shot sizes and natural movement.\nAudio: Synchronized ambience, Foley and emotional music.\nEditing: Maintain story continuity and smooth transitions.\n\n";
 }
 out+="FINAL POST-PRODUCTION\nApply consistent color grading, balanced sound mix, clean transitions and export in "+val("videoRatio")+" format.";
 put("videoOutput",out);
}
function makeFullPrompt(){
 var n=val("projectName"),s=val("projectStory");if(!n||!s){alert("Enter project name and story.");return}
 put("fullOutput","CODD FRAME — COMPLETE VIDEO PRODUCTION PROMPT\n\nPROJECT: "+n+"\nVISUAL STYLE: "+val("projectStyle")+"\n\nSTORY:\n"+s+"\n\nCHARACTER CONSISTENCY:\nKeep every character visually identical across all scenes. Preserve facial features, body proportions, costume, colors and accessories.\n\nSCENE DIRECTION:\nBreak the story into clear cinematic scenes. Every scene must continue naturally from the previous scene. Use appropriate wide shots, medium shots, close-ups and point-of-view shots.\n\nCAMERA:\nUse motivated camera movement, smooth tracking, controlled push-ins, cinematic framing and clear visual composition.\n\nLIGHTING & COLOR:\nUse physically believable lighting, atmospheric depth, detailed textures and consistent cinematic color grading.\n\nSOUND DESIGN:\nSynchronize dialogue, ambience, Foley, action sound effects and emotional background music with the events on screen.\n\nEDITING:\nMaintain pacing, continuity, visual clarity and emotional impact. Avoid random transitions and disconnected shots.\n\nQUALITY:\nHigh-quality cinematic production, natural movement, expressive acting, polished visuals and professional sound design.\n\nIMPORTANT:\nDo not change character designs between scenes. Avoid artificial-looking motion, inconsistent environments and unrelated visual details.");
}
document.querySelectorAll("details.tool").forEach(function(item){
 item.addEventListener("toggle",function(){
  if(item.open){
   document.querySelectorAll("details.tool").forEach(function(other){
    if(other!==item)other.open=false;
   });
  }
 });
});

/* HOME PAGE CARD NAVIGATION */
(function(){
 var dashboard=document.getElementById("toolDashboard");
 var back=document.getElementById("backToDashboard");
 var heading=document.getElementById("workspaceHeading");
 var tools=Array.prototype.slice.call(document.querySelectorAll("details.tool"));
 if(!dashboard || !tools.length)return;
 var sidebar=document.getElementById("sidebarTools");

 tools.forEach(function(tool,index){
  var summary=tool.querySelector("summary");
  var title=summary.querySelector(".tool-title");
  var subtitle=summary.querySelector(".tool-sub");
  var icon=summary.querySelector(".tool-icon");
  var card=document.createElement("button");
  card.type="button";
  card.className="tool-card";
  card.innerHTML='<span class="tool-icon"></span><span class="tool-title"></span><span class="tool-sub"></span><span class="card-open">OPEN STUDIO →</span>';
  var toolIcons=[
   {symbol:"✧",name:"story",label:"Story spark"},
   {symbol:"▤",name:"scenes",label:"Scene script"},
   {symbol:"♟",name:"character",label:"Character"},
   {symbol:"◉",name:"cinema",label:"Cinematic frame"},
   {symbol:"♫",name:"sound",label:"Sound"},
   {symbol:"▶",name:"video",label:"Video"},
   {symbol:"✦",name:"prompt",label:"Production prompt"},
   {symbol:"▣",name:"export",label:"Video export"},
   {symbol:"✧",name:"chatgpt",label:"ChatGPT assistant"}
  ];
  var iconData=toolIcons[index]||{symbol:"✧",name:"creative"};
  card.querySelector(".tool-icon").textContent=iconData.symbol;
  card.querySelector(".tool-icon").classList.add("tool-icon-"+iconData.name);
  card.querySelector(".tool-icon").setAttribute("aria-label",iconData.label);
  if(icon){icon.textContent=iconData.symbol;icon.classList.add("tool-icon-"+iconData.name);}

  card.querySelector(".tool-title").textContent=title?title.textContent:"Creative Tool";
  card.querySelector(".tool-sub").textContent=subtitle?subtitle.textContent:"Create your project";
  dashboard.appendChild(card);

  tool.classList.add("workspace-hidden");
  tool.open=false;
  card.addEventListener("click",function(){
   tools.forEach(function(other){other.classList.add("workspace-hidden");other.open=false;});
   tool.classList.remove("workspace-hidden");
   tool.open=true;
   dashboard.style.display="none";
   back.style.display="inline-block";
   heading.textContent=title?title.textContent:"Creative Workspace";
   heading.style.display="block";
   window.scrollTo(0,0);
  });
 });
 back.addEventListener("click",function(){
  tools.forEach(function(tool){tool.classList.add("workspace-hidden");tool.open=false;});
  dashboard.style.display="grid";
  back.style.display="none";
  heading.style.display="none";
  window.scrollTo(0,0);
 });
})();




/* VIDEO CREATOR — local scene assembly and 4K WebM export */
var vcMedia=[];
var vcScenes=[];
var vcUrls=[];
function vcSetStatus(message){var el=document.getElementById("vcStatus");if(el)el.textContent=message;}
function vcModeChanged(){
 var manual=document.getElementById("vcMode").value==="manual";
 if(vcScenes.length)vcRenderSceneList();
 vcSetStatus(manual?"Manual mode: edit each scene description and use arrows to reorder scenes.":"Automatic mode: story-based scene descriptions are generated from the story.");
}
function vcLoadFiles(event){
 vcUrls.forEach(function(url){URL.revokeObjectURL(url);});vcUrls=[];vcMedia=[];
 var files=Array.prototype.slice.call(event.target.files||[]);
 files.forEach(function(file,index){
  var url=URL.createObjectURL(file);vcUrls.push(url);
  var item={name:file.name,type:file.type,url:url,file:file,index:index};
  if(file.type.indexOf("image/")===0){
   item.kind="image";item.element=new Image();item.element.src=url;
  }else if(file.type.indexOf("video/")===0){
   item.kind="video";item.element=document.createElement("video");item.element.src=url;item.element.muted=true;item.element.playsInline=true;item.element.preload="auto";
  }
  if(item.kind)vcMedia.push(item);
 });
 vcSetStatus(vcMedia.length+" media file(s) loaded. Click BUILD SCENES FROM STORY.");
}
function vcSplitStory(){
 var story=(document.getElementById("vcStory").value||"").trim();
 if(!story)return [];
 var paras=story.split(/\\n\\s*\\n/).map(function(x){return x.trim();}).filter(Boolean);
 var beats=[];
 paras.forEach(function(p){
  var sentences=p.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[p];
  var group="";
  sentences.forEach(function(sentence){
   sentence=sentence.trim();if(!sentence)return;
   group+=(group?" ":"")+sentence;
   if(/[.!?]$/.test(sentence)||group.length>260){beats.push(group.trim());group="";}
  });
  if(group)beats.push(group.trim());
 });
 if(beats.length<=1 && beats[0] && beats[0].length>220){
  var words=beats[0].split(/\\s+/),chunk=[];
  beats=[];words.forEach(function(word){chunk.push(word);if(chunk.length>=35){beats.push(chunk.join(" "));chunk=[];}});
  if(chunk.length)beats.push(chunk.join(" "));
 }
 return beats;
}
function vcSceneDirection(text,index){
 var t=text.toLowerCase(),shot="Medium cinematic shot",move="Slow tracking movement",light="Natural cinematic lighting",sound="Location ambience and subtle Foley",beat="Story progression";
 if(/forest|river|village|mountain|sea|ocean|house|room|street|sunrise|sunset|rain|night|morning/.test(t)){shot="Wide establishing shot revealing the story location";move="Slow pan across the environment";light=/night|dark|moon/.test(t)?"Cool moonlight with atmospheric shadows":"Soft natural light with cinematic depth";beat="Establish the setting and atmosphere";}
 if(/walk|runs|running|chase|escape|jumps|fight|attacks|falls|drives|flies|swims/.test(t)){shot="Dynamic wide shot followed by action close-up";move="Tracking camera following the character's movement";sound="Footsteps or movement Foley, action effects and environmental ambience";beat="Show the action clearly with readable movement";}
 if(/sad|cries|crying|tears|love|hugs|goodbye|misses|dies|heartbroken|emotional/.test(t)){shot="Emotional close-up focused on facial expression";move="Very slow push-in";light="Soft directional light with gentle shadows";sound="Quiet ambience, delicate Foley and restrained emotional music";beat="Hold on the character's emotional reaction";}
 if(/mystery|secret|strange|shadow|dark|danger|fear|scared|monster|unknown|suspense/.test(t)){shot="Suspenseful wide shot moving into a close-up";move="Slow cautious push-in";light="Low-key lighting with deep shadows";sound="Low atmospheric drone, faint wind and suspense accent";beat="Build suspense and reveal visual clues";}
 if(/finds|discovers|opens|reveals|sees|appears|surprise|suddenly/.test(t)){shot="Over-the-shoulder reveal shot then reaction close-up";move="Slow dolly-in followed by a reveal pan";sound="Object Foley and a subtle reveal sound";beat="Emphasize the discovery and the character's reaction";}
 if(/talks|says|asks|replies|whispers|shouts|speaks/.test(t)){shot="Medium dialogue shot with reaction close-ups";move="Gentle alternating camera angles";sound="Clear dialogue space with quiet room tone";beat="Show who is speaking and capture reactions";}
 return {shot:shot,movement:move,lighting:light,sound:sound,beat:beat};
}
function vcBuildScenes(){
 var parts=vcSplitStory();
 if(!parts.length && !vcMedia.length){vcSetStatus("Paste your story first, or add media files.");return;}
 if(!parts.length)parts=vcMedia.map(function(m,i){return "Scene "+(i+1)+": "+m.name;});
 var manual=document.getElementById("vcMode").value==="manual";
 vcScenes=parts.map(function(text,index){
  var direction=vcSceneDirection(text,index);
  return {text:text.trim(),direction:direction,media:vcMedia[index]||null,duration:vcMedia[index]&&vcMedia[index].kind==="video"?Math.max(1,Math.min(30,vcMedia[index].element.duration||5)):4};
 });
 vcRenderSceneList();
 vcDrawScene(vcScenes[0],0);
 vcSetStatus((manual?"Manual scene draft created. Edit each scene below. ":"Automatic story-matched breakdown created. ")+vcScenes.length+" scenes. Camera, lighting and sound suggestions are based on each scene's story action. Upload matching media in the same order.");
}
function vcRenderSceneList(){
 var box=document.getElementById("vcSceneList");if(!box)return;
 if(!vcScenes.length){box.textContent="No scenes yet.";return;}
 box.innerHTML="";
 var manual=document.getElementById("vcMode").value==="manual";
 var cameraChoices=["Wide establishing shot","Extreme wide shot","Medium shot","Close-up","Extreme close-up","Over-the-shoulder shot","POV shot","Low-angle shot","High-angle shot","Bird's-eye view","Dutch angle","Tracking action shot","Reveal shot"];
 var moveChoices=["Static tripod","Slow push-in","Pull-back / dolly-out","Pan left","Pan right","Tilt up","Tilt down","Tracking follow","Orbit / 360 move","Handheld camera","Crane / aerial move","Whip pan"];
 var soundChoices=["Auto story-matched sound","Forest / nature ambience","Village / street ambience","Rain / wind ambience","Footsteps / movement Foley","Action / impact effects","Suspense drone / tension","Emotional piano / strings","Dialogue / room tone","Discovery / reveal accent","Water / river ambience","Silence / dramatic pause"];
 function addSelect(parent,label,choices,current,onchange){
  var wrap=document.createElement("label");wrap.className="vc-manual-field";wrap.textContent=label;
  var select=document.createElement("select");if(current&&choices.indexOf(current)<0){var currentOpt=document.createElement("option");currentOpt.value=current;currentOpt.textContent=current;select.appendChild(currentOpt);}choices.forEach(function(choice){var opt=document.createElement("option");opt.value=choice;opt.textContent=choice;select.appendChild(opt);});
  select.value=current;select.onchange=function(){onchange(select.value);vcRenderSceneList();};wrap.appendChild(select);parent.appendChild(wrap);
 }
 vcScenes.forEach(function(scene,index){
  var row=document.createElement("div");row.className="vc-scene-row vc-scene-editor";
  var info=document.createElement("div");info.className="vc-scene-info";
  var title=document.createElement("strong");title.textContent="SCENE "+(index+1)+(scene.media?" · "+scene.media.name:" · MEDIA NOT ASSIGNED");
  var desc=document.createElement("textarea");desc.className="vc-scene-edit";desc.value=scene.text;desc.setAttribute("aria-label","Edit scene "+(index+1)+" story action");desc.disabled=!manual;
  desc.onchange=function(){scene.text=desc.value;scene.direction=vcSceneDirection(scene.text,index);if(scene.soundChoice&&scene.soundChoice!=="Auto story-matched sound"){}else scene.soundChoice="Auto story-matched sound";vcRenderSceneList();vcDrawScene(vcScenes[0],0);};
  info.appendChild(title);info.appendChild(desc);
  if(manual){
   var fields=document.createElement("div");fields.className="vc-manual-grid";
   addSelect(fields,"CAMERA ANGLE",cameraChoices,scene.cameraChoice||scene.direction.shot,function(v){scene.cameraChoice=v;});
   addSelect(fields,"CAMERA MOVEMENT",moveChoices,scene.movementChoice||scene.direction.movement,function(v){scene.movementChoice=v;});
   addSelect(fields,"SOUND / MUSIC",soundChoices,scene.soundChoice||"Auto story-matched sound",function(v){scene.soundChoice=v;});
   info.appendChild(fields);
  }
  var direction=document.createElement("span");direction.className="vc-scene-direction";
  var selectedSound=scene.soundChoice&&scene.soundChoice!=="Auto story-matched sound"?scene.soundChoice:scene.direction.sound;
  direction.textContent="STORY BEAT: "+scene.direction.beat+" | CAMERA: "+(scene.cameraChoice||scene.direction.shot)+" | MOVEMENT: "+(scene.movementChoice||scene.direction.movement)+" | LIGHT: "+scene.direction.lighting+" | SOUND: "+selectedSound;
  info.appendChild(direction);row.appendChild(info);
  if(manual){
   var controls=document.createElement("div");controls.className="vc-scene-controls";
   var up=document.createElement("button");up.type="button";up.className="secondary";up.textContent="↑";up.disabled=index===0;up.onclick=function(){vcMoveScene(index,-1);};
   var down=document.createElement("button");down.type="button";down.className="secondary";down.textContent="↓";down.disabled=index===vcScenes.length-1;down.onclick=function(){vcMoveScene(index,1);};
   controls.appendChild(up);controls.appendChild(down);row.appendChild(controls);
  }
  box.appendChild(row);
 });
}
function vcMoveScene(index,delta){
 var target=index+delta;if(target<0||target>=vcScenes.length)return;
 var temp=vcScenes[index];vcScenes[index]=vcScenes[target];vcScenes[target]=temp;vcRenderSceneList();vcSetStatus("Scene order updated.");
}
function vcClear(){
 vcScenes=[];vcMedia=[];vcUrls.forEach(function(url){URL.revokeObjectURL(url);});vcUrls=[];
 var input=document.getElementById("vcFiles");if(input)input.value="";
 var aiResults=document.getElementById("vcAiResults");if(aiResults)aiResults.innerHTML="";
 var list=document.getElementById("vcSceneList");if(list)list.textContent="Your scene list will appear here after you add media and build scenes.";
 var link=document.getElementById("vcDownload");if(link){link.style.display="none";if(link.href)URL.revokeObjectURL(link.href);link.removeAttribute("href");}
 vcSetStatus("Project cleared.");
}
function vcDimensions(){
 var res=document.getElementById("vcResolution").value,ratio=document.getElementById("vcRatio").value;
 var base=res==="4k"?3840:res==="1080"?1920:1280;
 return ratio==="9:16"?{w:Math.round(base*9/16),h:base}:{w:base,h:Math.round(base*9/16)};
}
function vcDrawScene(scene,index){
 var canvas=document.getElementById("vcPreview");if(!canvas)return;
 var d=vcDimensions();canvas.width=d.w;canvas.height=d.h;
 var ctx=canvas.getContext("2d");vcDrawFrame(ctx,canvas.width,canvas.height,scene,index,0);
}
function vcDrawFrame(ctx,w,h,scene,index,videoTime){
 ctx.fillStyle="#171a2c";ctx.fillRect(0,0,w,h);
 var media=scene&&scene.media,el=media&&media.element;
 if(media&&media.kind==="image"&&el.complete&&el.naturalWidth){
  var scale=Math.max(w/el.naturalWidth,h/el.naturalHeight),dw=el.naturalWidth*scale,dh=el.naturalHeight*scale;
  ctx.drawImage(el,(w-dw)/2,(h-dh)/2,dw,dh);
 }else if(media&&media.kind==="video"&&el.readyState>=2){
  var scaleV=Math.max(w/el.videoWidth,h/el.videoHeight),dwV=el.videoWidth*scaleV,dhV=el.videoHeight*scaleV;
  ctx.drawImage(el,(w-dwV)/2,(h-dhV)/2,dwV,dhV);
 }else{
  var grad=ctx.createLinearGradient(0,0,w,h);grad.addColorStop(0,"#242744");grad.addColorStop(1,"#574d83");ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
  ctx.fillStyle="#c9b783";ctx.font="bold "+Math.round(w*.025)+"px Arial";ctx.fillText("CODD FRAME  /  SCENE "+(index+1),w*.08,h*.39);
 }
 var text=scene?scene.text:"CODD FRAME";var fs=Math.max(24,Math.round(w*.022));
 ctx.fillStyle="rgba(10,12,24,.72)";ctx.fillRect(0,h*.76,w,h*.24);
 ctx.fillStyle="#ffffff";ctx.font="bold "+fs+"px Arial";ctx.textBaseline="top";
 var words=text.split(/\s+/),lines=[],line="";
 words.forEach(function(word){var test=line?line+" "+word:word;if(ctx.measureText(test).width>w*.84&&line){lines.push(line);line=word;}else line=test;});
 if(line)lines.push(line);
 lines.slice(0,4).forEach(function(l,i){ctx.fillText(l,w*.08,h*.79+i*fs*1.35);});
}
async function vcWait(ms){return new Promise(function(resolve){setTimeout(resolve,ms);});}
async function vcPlaySequence(ctx,canvas){
 for(var i=0;i<vcScenes.length;i++){
  var scene=vcScenes[i],media=scene.media,el=media&&media.element;
  var duration=scene.duration||4,start=performance.now();
  if(media&&media.kind==="video"){
   try{el.pause();el.currentTime=0;await new Promise(function(resolve){if(el.readyState>=1)resolve();else{el.onloadedmetadata=resolve;el.onerror=resolve;}});duration=Math.max(1,Math.min(30,el.duration||duration));scene.duration=duration;await el.play();}catch(e){}
  }
  await new Promise(function(resolve){
   function frame(now){
    vcDrawFrame(ctx,canvas.width,canvas.height,scene,i,now-start);
    if(now-start>=duration*1000){if(media&&media.kind==="video")el.pause();resolve();return;}
    requestAnimationFrame(frame);
   }requestAnimationFrame(frame);
  });
 }
}
async function vcPreviewPlay(){
 if(!vcScenes.length){vcSetStatus("Build your scenes first.");return;}
 var canvas=document.getElementById("vcPreview"),ctx=canvas.getContext("2d");
 vcSetStatus("Playing preview...");
 await vcPlaySequence(ctx,canvas);
 vcSetStatus("Preview finished.");
}
async function vcExport(){
 if(!vcScenes.length){vcSetStatus("Build your scenes first.");return;}
 var canvas=document.getElementById("vcPreview"),ctx=canvas.getContext("2d"),d=vcDimensions();
 canvas.width=d.w;canvas.height=d.h;
 if(!canvas.captureStream||!window.MediaRecorder){vcSetStatus("This browser does not support video recording. Try a newer Chrome or Edge browser.");return;}
 var stream=canvas.captureStream(30),audioContext=null,audioDestination=null,mime="video/webm;codecs=vp9";
 try{var AudioCtx=window.AudioContext||window.webkitAudioContext;if(AudioCtx){audioContext=new AudioCtx();audioDestination=audioContext.createMediaStreamDestination();vcScenes.forEach(function(scene){var el=scene.media&&scene.media.kind==="video"?scene.media.element:null;if(el&&!el.__vcAudioNode){el.__vcAudioNode=audioContext.createMediaElementSource(el);el.__vcAudioNode.connect(audioDestination);}if(el){el.muted=false;el.volume=1;}});audioContext.resume();audioDestination.stream.getAudioTracks().forEach(function(track){stream.addTrack(track);});}}catch(audioError){vcSetStatus("Video export starting; browser audio mixing is unavailable, so generated clip audio may be absent.");}
 if(!MediaRecorder.isTypeSupported(mime))mime="video/webm;codecs=vp8";
 if(!MediaRecorder.isTypeSupported(mime))mime="video/webm";
 var chunks=[],recorder;
 try{recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:d.w>=3000?18000000:8000000});}
 catch(e){vcSetStatus("Could not start video export in this browser: "+e.message);return;}
 recorder.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
 var done=new Promise(function(resolve){recorder.onstop=resolve;});
 recorder.start(1000);
 vcSetStatus("Exporting "+d.w+" × "+d.h+" video. Keep this tab open until export finishes.");
 try{await vcPlaySequence(ctx,canvas);}catch(e){vcSetStatus("Export stopped: "+e.message);}
 recorder.stop();await done;stream.getTracks().forEach(function(t){t.stop();});if(audioContext){audioContext.close().catch(function(){});}
 var blob=new Blob(chunks,{type:"video/webm"}),url=URL.createObjectURL(blob),link=document.getElementById("vcDownload");
 if(link.href)URL.revokeObjectURL(link.href);
 link.href=url;link.download="codd-frame-"+(d.w>=3000?"4k":d.w>=1900?"1080p":"720p")+"-"+Date.now()+".webm";link.style.display="inline-block";
 vcSetStatus("Export complete: "+d.w+" × "+d.h+" WebM video. Use DOWNLOAD EXPORTED VIDEO below. Generated clip audio is included when this browser supports audio mixing; check playback before publishing.");
}


async function vcAiRequest(path,options){
 var backendField=document.getElementById("vcBackend");
 var homeBackendField=document.getElementById("cfChatBackend");
 var tokenField=document.getElementById("vcAppToken");
 var homeTokenField=document.getElementById("cfChatToken");
 var base=((backendField&&backendField.value)||(homeBackendField&&homeBackendField.value)||localStorage.getItem("coddFrameWorkerUrl")||"").trim().replace(/\/$/,"");
 var token=((tokenField&&tokenField.value)||(homeTokenField&&homeTokenField.value)||localStorage.getItem("coddFrameAppToken")||"").trim();
 if(!base||!token)throw new Error("Open Connect AI services on the Home page and enter your Cloudflare Worker URL and App Access Token.");
 var response=await fetch(base+path,Object.assign({headers:{"Content-Type":"application/json","X-App-Token":token}},options||{}));
 var data=await response.json().catch(function(){return {};});
 if(!response.ok){var detail=data.error||data.message||("Backend error "+response.status);if(response.status===504)detail="fal returned 504 Gateway Timeout. The video job did not start in time or fal is temporarily busy. Wait 1–2 minutes and try again; do not click repeatedly. Details: "+detail;throw new Error(detail+" (HTTP "+response.status+")");}
 return data;
}
function vcAiPrompt(scene,index){
 var style=document.getElementById("vcAiStyle").value.trim();
 var camera=scene.cameraChoice||scene.direction.shot;
 var movement=scene.movementChoice||scene.direction.movement;
 var sound=scene.soundChoice&&scene.soundChoice!=="Auto story-matched sound"?scene.soundChoice:scene.direction.sound;
 return (style+"\n\nCreate scene "+(index+1)+" of a continuous story. Visual action: "+scene.text+
 "\nCamera angle: "+camera+". Camera movement: "+movement+". Lighting: "+scene.direction.lighting+
 ".\nAudio direction: "+sound+". Generate matching natural sound effects and atmospheric background music where supported."+
 "\nCinematic composition, coherent motion, clear subject, consistent character design, no captions, no written text, no logos.").slice(0,4900);
}
function vcShowAiResult(scene,index,url){
 scene.media={kind:"video",name:"AI GENERATED SCENE "+(index+1),element:null,url:url};
 var video=document.createElement("video");video.crossOrigin="anonymous";video.preload="metadata";video.controls=true;video.playsInline=true;video.src=url;
 scene.media.element=video;scene.duration=5;
 video.onloadedmetadata=function(){scene.duration=Math.max(2,Math.min(15,video.duration||5));};
 var box=document.getElementById("vcAiResults");var card=document.createElement("div");card.className="vc-ai-result";
 var title=document.createElement("strong");title.textContent="SCENE "+(index+1)+" — AI VIDEO READY";
 var link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener";link.textContent="OPEN / DOWNLOAD SCENE "+(index+1);
 card.appendChild(title);card.appendChild(video);card.appendChild(link);box.appendChild(card);
}
async function vcGenerateAI(){
 if(!vcScenes.length){vcSetStatus("First paste your story and click BUILD SCENES FROM STORY.");return;}
 var button=document.getElementById("vcAiGenerateBtn");button.disabled=true;
 var results=document.getElementById("vcAiResults");results.innerHTML="";
 var duration=parseInt(document.getElementById("vcAiDuration").value,10);
 var resolution=document.getElementById("vcAiResolution").value;
 var ratio=document.getElementById("vcRatio").value;
 try{
  for(var i=0;i<vcScenes.length;i++){
   var scene=vcScenes[i];
   vcSetStatus("Submitting AI video request for scene "+(i+1)+" of "+vcScenes.length+"…");
   var job=await vcAiRequest("/api/generate",{method:"POST",body:JSON.stringify({prompt:vcAiPrompt(scene,i),duration:duration,resolution:resolution,aspect_ratio:ratio})});
   if(!job.request_id)throw new Error("Backend did not return a video request ID.");
   var status=null,tries=0;
   while(tries<180){
    await vcWait(5000);tries++;
    status=await vcAiRequest("/api/status?request_id="+encodeURIComponent(job.request_id),{method:"GET"});
    if(status.status==="COMPLETED")break;
    if(status.status==="FAILED"||status.status==="ERROR"||status.status==="CANCELLED")throw new Error("Scene "+(i+1)+" failed in the video service: "+(status.error||status.status));
    vcSetStatus("Generating scene "+(i+1)+"/"+vcScenes.length+" · "+(status.status||"IN QUEUE")+" · please keep this page open.");
   }
   if(!status||status.status!=="COMPLETED")throw new Error("Scene "+(i+1)+" is taking too long. Try again later.");
   if(status.error)throw new Error("Scene "+(i+1)+" failed: "+status.error);
   var result=await vcAiRequest("/api/result?request_id="+encodeURIComponent(job.request_id),{method:"GET"});
   var url=result.video&&result.video.url;
   if(!url)throw new Error("Scene "+(i+1)+" completed but the video URL was missing.");
   vcShowAiResult(scene,i,url);
   vcRenderSceneList();
   vcSetStatus("Scene "+(i+1)+" of "+vcScenes.length+" generated successfully.");
  }
  if(vcScenes.length)vcDrawScene(vcScenes[0],0);
  vcSetStatus("All "+vcScenes.length+" AI scene clips are ready. Play or download each clip below. Use EXPORT VIDEO to assemble a visual sequence; 4K export is an upscale from the generated 720p/1080p clips.");
 }catch(error){
  vcSetStatus("AI generation stopped: "+error.message);
 }finally{button.disabled=false;}
}


function studioGoHome(event){
 if(event)event.preventDefault();
 document.querySelectorAll("details.tool").forEach(function(tool){tool.classList.add("workspace-hidden");tool.open=false;});
 var dashboard=document.getElementById("toolDashboard");if(dashboard)dashboard.style.display="none";
 var back=document.getElementById("backToDashboard");if(back)back.style.display="none";
 var heading=document.getElementById("workspaceHeading");if(heading)heading.style.display="none";
 var homeChat=document.getElementById("cfHomeChat");if(homeChat)homeChat.style.display="block";
 document.querySelectorAll(".sidebar-link").forEach(function(x){x.classList.remove("active");});
 var home=document.querySelector('.sidebar-link[href="#home"]');if(home)home.classList.add("active");
}
function studioOpenVideo(event){
 if(event)event.preventDefault();
 var homeChat=document.getElementById("cfHomeChat");if(homeChat)homeChat.style.display="none";
 var cards=document.querySelectorAll("#toolDashboard .tool-card");if(cards[7])cards[7].click();
 document.querySelectorAll(".sidebar-link").forEach(function(x){x.classList.remove("active");});
 var link=document.querySelector('.sidebar-link[href="#create"]');if(link)link.classList.add("active");
}


/* CHATGPT CREATIVE ASSISTANT — uses the secure Cloudflare Worker proxy */
async function cfSendChat(){
 var input=document.getElementById("cfChatInput");
 var status=document.getElementById("cfChatStatus");
 var button=document.getElementById("cfChatSend");
 var message=input.value.trim();
 if(!message){status.textContent="Type a message first.";return;}
 button.disabled=true;status.textContent="ChatGPT is thinking...";
 try{
  var result=await vcAiRequest("/api/chat",{method:"POST",body:JSON.stringify({
   message:message,
   language:document.getElementById("cfChatLanguage").value,
   task:document.getElementById("cfChatTask").value
  })});
  status.textContent=result.reply||"The AI returned an empty response.";
 }catch(error){
  status.textContent="ChatGPT connection error: "+error.message;
 }finally{button.disabled=false;}
}


function cfUseSuggestion(text){
 var input=document.getElementById("cfChatInput");
 if(input){input.value=text;input.focus();}
}


/* HOME CHAT CONNECTION SETTINGS */
function cfSaveConnection(){
 var urlField=document.getElementById("cfChatBackend");
 var tokenField=document.getElementById("cfChatToken");
 var status=document.getElementById("cfConnectionStatus");
 var url=(urlField.value||"").trim().replace(/\/$/,"");
 var token=(tokenField.value||"").trim();
 if(!url||!token){
  status.textContent="Enter both the Cloudflare Worker URL and App Access Token.";
  status.className="cf-connection-status is-error";
  return;
 }
 if(!/^https:\/\/[a-z0-9.-]+(?::\d+)?(?:\/.*)?$/i.test(url)){
  status.textContent="Worker URL must start with https://";
  status.className="cf-connection-status is-error";
  return;
 }
 try{
  localStorage.setItem("coddFrameWorkerUrl",url);
  localStorage.setItem("coddFrameAppToken",token);
 }catch(e){}
 var backend=document.getElementById("vcBackend");
 var appToken=document.getElementById("vcAppToken");
 if(backend)backend.value=url;
 if(appToken)appToken.value=token;
 status.textContent="Connection details saved in this browser. Testing Worker...";
 status.className="cf-connection-status";
 fetch(url+"/health").then(function(r){
  if(!r.ok)throw new Error("Worker health check returned "+r.status);
  return r.json();
 }).then(function(data){
  status.textContent=data.ok?"Worker is reachable. ChatGPT still needs OPENAI_API_KEY set in Cloudflare.":"Worker replied, but its health response was unexpected.";
 }).catch(function(e){
  status.textContent="Could not reach Worker: "+e.message+". Check the Worker URL and deployment.";
  status.className="cf-connection-status is-error";
 });
}

(function cfRestoreConnection(){
 try{
  var url=localStorage.getItem("coddFrameWorkerUrl")||"";
  var token=localStorage.getItem("coddFrameAppToken")||"";
  var homeUrl=document.getElementById("cfChatBackend");
  var homeToken=document.getElementById("cfChatToken");
  var backend=document.getElementById("vcBackend");
  var appToken=document.getElementById("vcAppToken");
  if(homeUrl)homeUrl.value=url;
  if(homeToken)homeToken.value=token;
  if(backend)backend.value=url;
  if(appToken)appToken.value=token;
  var status=document.getElementById("cfConnectionStatus");
  if(status&&url&&token)status.textContent="Connection details loaded. Click SAVE CONNECTION to test the Worker.";
 }catch(e){}
})();


/* Static sidebar navigation: reliable even if dashboard cards are rebuilt */
function studioOpenTool(index){
 var cards=document.querySelectorAll("#toolDashboard .tool-card");
 if(cards[index]){cards[index].click();return;}
 var tools=document.querySelectorAll("details.tool");
 if(!tools[index])return;
 tools.forEach(function(tool){tool.classList.add("workspace-hidden");tool.open=false;});
 tools[index].classList.remove("workspace-hidden");
 tools[index].open=true;
 var dashboard=document.getElementById("toolDashboard");if(dashboard)dashboard.style.display="none";
 var back=document.getElementById("backToDashboard");if(back)back.style.display="inline-block";
 var heading=document.getElementById("workspaceHeading");
 if(heading){heading.textContent=tools[index].querySelector(".tool-title").textContent;heading.style.display="block";}
 var homeChat=document.getElementById("cfHomeChat");if(homeChat)homeChat.style.display="none";
 window.scrollTo(0,0);
}
