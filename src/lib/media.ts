/**
 * Every photograph used on the public site, in one place.
 * The portrait is a project asset; the rest are free-licence Unsplash photos (https://unsplash.com/license),
 * served through next/image. To use your own photo, drop it in /public and change `src` here.
 * These are illustrative scenes, never presented as specific learners, events or speakers.
 */
export type Photo = { src: string; alt: string; credit?: string };

const u = (id: string, alt: string): Photo => ({ src: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`, alt, credit: "Unsplash" });

export const PHOTOS = {
  mentor: { src: "/nitienaa-rao.webp", alt: "Nitienaa Rao, Transformational Identity and Leadership Coach" },

  workshopRoom: u("photo-1524178232363-1fb2b075b655", "Learners in a bright classroom facing a projector screen"),
  facilitator: u("photo-1664382953481-141e97ad9825", "A facilitator explaining an idea to a small group"),
  studyTogether: u("photo-1565598571120-4081876df4f7", "Two learners working together on laptops"),
  conversation: u("photo-1554881070-0f77dbb0f2b7", "Two women in conversation at a table"),
  stickyWall: u("photo-1542626991-cbc4e32524cc", "A hand placing sticky notes on a planning wall"),
  deskNotebook: u("photo-1733758283615-224f76ab0792", "A man at a desk with a notebook and pen"),
  casualTalk: u("photo-1761250246894-ee2314939662", "Three people talking in a relaxed meeting"),
  whiteboardPair: u("photo-1581091877018-dac6a371d50f", "Two colleagues discussing ideas at a whiteboard"),
  teamWorkshop: u("photo-1557804506-669a67965ba0", "A team on laptops listening to a colleague at a whiteboard"),
  audience: u("photo-1540575467063-178a50c2df87", "An audience seated in rows at a talk"),
  stageTalk: u("photo-1587825140708-dfaf72ae4b04", "A speaker on stage addressing a large audience"),
  speakerCrowd: u("photo-1544531586-fde5298cdd40", "A speaker in front of an attentive crowd"),
  tableMeeting: u("photo-1517048676732-d65bc937f952", "People around a table taking notes during a session"),
  meetingLaptop: u("photo-1517245386807-bb43f82c33c4", "A person gesturing during a meeting beside a laptop"),
  groupSession: u("photo-1515187029135-18ee286d815b", "A group listening closely in a busy session"),
  journaling: u("photo-1579017308347-e53e0d2fc5e9", "A woman writing reflections in a notebook"),
  writing: u("photo-1517971071642-34a2d3ecc9cd", "A hand writing on paper with a pen"),
  library: u("photo-1481627834876-b7833e8f5570", "A long library aisle lined with books"),
  mentoring: u("photo-1573497620053-ea5300f94f21", "Two women in a one-to-one mentoring conversation"),
  mentorWindow: u("photo-1573496546038-82f9c39f6365", "Two women laughing together by a window"),
  laptopPair: u("photo-1527689368864-3a821dbccc34", "Two women talking while looking at a laptop"),
  laptopLearner: u("photo-1515378791036-0648a3ef77b2", "A learner working on a laptop"),
  studyDesk: u("photo-1434030216411-0b793f4b4173", "Notes, a mug and a pen on a study desk"),
  onlineStudent: u("photo-1593698054469-2bb6fdf4b512", "A learner with headphones taking notes during an online class"),
  teamLaptops: u("photo-1522071820081-009f0129c71c", "A small team collaborating around laptops"),
  presentationScreen: u("photo-1505373877841-8d25f7d46678", "A presenter in front of a large screen in a dark room"),
  brickWorkshop: u("photo-1591115765373-5207764f72e7", "A presenter leading a workshop in a brick-walled studio"),
  microphone: u("photo-1475721027785-f74eccf877e2", "A microphone in front of a blurred audience"),
  notebookFlat: u("photo-1586380951230-e6703d9f6833", "An open notebook and pen on soft fabric"),
  headphonesLearner: u("photo-1513258496099-48168024aec0", "A learner with headphones concentrating at a laptop"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;
export const photo = (k: PhotoKey) => PHOTOS[k];
