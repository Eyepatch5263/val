import { Scene } from './types';

export const storyScenes: Record<string, Scene> = {
    // ============ INTRO SEQUENCE ============
    'intro-1': {
        id: 'intro-1',
        chapter: 'Prologue',
        chapterTitle: 'The Beginning',
        image: '/images/prologue.png',
        dialogues: [
            { id: 'd1', text: 'Hey... can I tell you something?', delay: 0 },
            { id: 'd2', text: "I've been wanting to share this with you for a while…", delay: 2000 },
        ],
        emotion: 'neutral',
        background: 'evening',
        nextSceneId: 'intro-2',
    },

    'intro-2': {
        id: 'intro-2',
        dialogues: [
            { id: 'd1', text: "It's a little story.", delay: 0 },
            { id: 'd2', text: 'A story about us.', delay: 1500 },
            { id: 'd3', text: 'Well... about how I see us.', delay: 3000 },
        ],
        emotion: 'hopeful',
        background: 'evening',
        nextSceneId: 'journey-cafe',
    },

    // ============ JOURNEY - CAFE SCENE ============
    'journey-cafe': {
        id: 'journey-cafe',
        chapter: 'Chapter 1',
        chapterTitle: 'The Little Things',
        image: '/images/cafe.png',
        dialogues: [
            { id: 'd1', text: 'Remember that time we grabbed tea together? ☕', delay: 0 },
            { id: 'd2', text: 'I remember trying not to stare...', delay: 2000 },
            { id: 'd3', text: 'The way you laughed at something silly I said.', delay: 4000 },
            { id: 'd4', text: 'That moment stayed with me.', delay: 6000 },
        ],
        emotion: 'hopeful',
        background: 'cafe',
        nextSceneId: 'journey-night',
    },

    // ============ JOURNEY - NIGHT SCENE ============
    'journey-night': {
        id: 'journey-night',
        chapter: 'Chapter 2',
        chapterTitle: 'Late Night Thoughts',
        image: '/images/night.png',
        dialogues: [
            { id: 'd1', text: 'And those late night conversations... ', delay: 0 },
            { id: 'd2', text: 'When the world was quiet, but we kept talking.', delay: 2000 },
            { id: 'd3', text: "I'd stay up just to see your messages.", delay: 4000 },
            { id: 'd4', text: 'Every notification from you made my heart skip.', delay: 6000 },
        ],
        emotion: 'hopeful',
        background: 'stars',
        nextSceneId: 'journey-lights',
    },

    // ============ JOURNEY - LIGHTS SCENE ============
    'journey-lights': {
        id: 'journey-lights',
        chapter: 'Chapter 3',
        chapterTitle: 'Walking Together',
        image: '/images/lights.png',
        dialogues: [
            { id: 'd1', text: 'I imagine us walking under the city lights... ', delay: 0 },
            { id: 'd2', text: 'Your hand in mine.', delay: 2000 },
            { id: 'd3', text: 'Not needing anywhere to go.', delay: 3500 },
            { id: 'd4', text: 'Just being together is enough.', delay: 5000 },
        ],
        emotion: 'hopeful',
        background: 'lights',
        nextSceneId: 'first-question',
    },

    // ============ FIRST QUESTION ============
    'first-question': {
        id: 'first-question',
        chapter: 'Chapter 4',
        chapterTitle: 'A Question',
        image: '/images/chapter_rose.png',
        dialogues: [
            { id: 'd1', text: "So I have to ask you something...", delay: 0 },
            { id: 'd2', text: 'Something I should have asked earlier.', delay: 2000 },
            { id: 'd3', text: 'Would you... want to be more than friends?', delay: 4000 },
        ],
        emotion: 'hopeful',
        background: 'lights',
        choices: [
            { id: 'yes1', text: 'Yes, I would ', nextSceneId: 'pre-final-yes', isYes: true },
            { id: 'no1', text: "I'm not sure...", nextSceneId: 'doubt-1', isNo: true },
        ],
    },

    // ============ DOUBT BRANCH 1 ============
    'doubt-1': {
        id: 'doubt-1',
        chapter: 'Interlude',
        chapterTitle: 'Doubt',
        image: '/images/doubt.png',
        dialogues: [
            { id: 'd1', text: 'Oh...', delay: 0 },
            { id: 'd2', text: 'Maybe I moved too fast.', delay: 1500 },
            { id: 'd3', text: "I'm sorry if this is sudden.", delay: 3000 },
        ],
        emotion: 'doubtful',
        background: 'rain',
        nextSceneId: 'doubt-1-continue',
    },

    'doubt-1-continue': {
        id: 'doubt-1-continue',
        dialogues: [
            { id: 'd1', text: "But let me show you something...", delay: 0 },
            { id: 'd2', text: 'Let me show you what I see when I think of you.', delay: 2000 },
        ],
        emotion: 'doubtful',
        background: 'rain',
        nextSceneId: 'memory-1',
    },

    // ============ MEMORY FLASHBACK 1 ============
    'memory-1': {
        id: 'memory-1',
        chapter: 'Memory',
        chapterTitle: 'The First Smile',
        image: '/images/chapter_memory.png',
        dialogues: [
            { id: 'd1', text: 'I remember the first time you smiled at me...', delay: 0 },
            { id: 'd2', text: 'It felt like the whole room lit up.', delay: 2000 },
            { id: 'd3', text: "I knew right then - you're someone special.", delay: 4000 },
        ],
        emotion: 'hopeful',
        background: 'memory',
        nextSceneId: 'second-question',
    },

    // ============ SECOND QUESTION ============
    'second-question': {
        id: 'second-question',
        chapter: 'Chapter 5',
        chapterTitle: 'Still Hoping',
        image: '/images/night.png',
        dialogues: [
            { id: 'd1', text: "I don't want to pressure you...", delay: 0 },
            { id: 'd2', text: 'But I have to know.', delay: 1500 },
            { id: 'd3', text: 'Is there any chance for us?', delay: 3000 },
        ],
        emotion: 'hopeful',
        background: 'stars',
        choices: [
            { id: 'yes2', text: 'Maybe there is... ', nextSceneId: 'hope-grows', isYes: true },
            { id: 'no2', text: "I still don't know", nextSceneId: 'doubt-2', isNo: true },
        ],
    },

    // ============ DOUBT BRANCH 2 ============
    'doubt-2': {
        id: 'doubt-2',
        chapter: 'Interlude',
        chapterTitle: 'Waiting',
        image: '/images/doubt.png',
        dialogues: [
            { id: 'd1', text: 'I understand...', delay: 0 },
            { id: 'd2', text: "Some things take time.", delay: 1500 },
            { id: 'd3', text: "I can wait. You're worth waiting for.", delay: 3000 },
        ],
        emotion: 'doubtful',
        background: 'rain',
        nextSceneId: 'doubt-2-continue',
    },

    'doubt-2-continue': {
        id: 'doubt-2-continue',
        dialogues: [
            { id: 'd1', text: 'But while you think...', delay: 0 },
            { id: 'd2', text: "Let me tell you why I can't stop thinking about you.", delay: 2000 },
        ],
        emotion: 'doubtful',
        background: 'rain',
        nextSceneId: 'memory-2',
    },

    // ============ MEMORY FLASHBACK 2 ============
    'memory-2': {
        id: 'memory-2',
        chapter: 'Memory',
        chapterTitle: 'The Little Details',
        image: '/images/chapter_memory.png',
        dialogues: [
            { id: 'd1', text: "It's the little things about you...", delay: 0 },
            { id: 'd2', text: 'The way you tilt your head when you think.', delay: 2000 },
            { id: 'd3', text: 'How your eyes light up when you talk about what you love.', delay: 4000 },
            { id: 'd4', text: 'I notice everything. I can\'t help it.', delay: 6000 },
        ],
        emotion: 'hopeful',
        background: 'memory',
        nextSceneId: 'third-question',
    },

    // ============ THIRD QUESTION ============
    'third-question': {
        id: 'third-question',
        chapter: 'Chapter 6',
        chapterTitle: 'One More Time',
        image: '/images/lights.png',
        dialogues: [
            { id: 'd1', text: "I promise I won't ask forever...", delay: 0 },
            { id: 'd2', text: 'But before I give up...', delay: 1500 },
            { id: 'd3', text: 'Will you give us a chance?', delay: 3000 },
        ],
        emotion: 'hopeful',
        background: 'lights',
        choices: [
            { id: 'yes3', text: "Let's try it", nextSceneId: 'hope-grows', isYes: true },
            { id: 'no3', text: "I need more time", nextSceneId: 'doubt-3', isNo: true },
        ],
    },

    // ============ DOUBT BRANCH 3 ============
    'doubt-3': {
        id: 'doubt-3',
        chapter: 'Interlude',
        chapterTitle: 'Hope',
        image: '/images/doubt.png',
        dialogues: [
            { id: 'd1', text: "That's okay...", delay: 0 },
            { id: 'd2', text: "I appreciate your honesty.", delay: 1500 },
            { id: 'd3', text: "Let me share one last memory with you.", delay: 3000 },
        ],
        emotion: 'doubtful',
        background: 'rain',
        nextSceneId: 'memory-3',
    },

    // ============ MEMORY FLASHBACK 3 ============
    'memory-3': {
        id: 'memory-3',
        chapter: 'Memory',
        chapterTitle: 'The Dream',
        image: '/images/chapter_memory.png',
        dialogues: [
            { id: 'd1', text: "Sometimes I imagine our future...", delay: 0 },
            { id: 'd2', text: 'Lazy Sunday mornings.', delay: 2000 },
            { id: 'd3', text: 'Adventures to places we\'ve never been.', delay: 4000 },
            { id: 'd4', text: 'Growing old together, still making each other laugh.', delay: 6000 },
            { id: 'd5', text: "It's a beautiful dream. And you're in every part of it.", delay: 8000 },
        ],
        emotion: 'hopeful',
        background: 'memory',
        nextSceneId: 'final-question',
    },

    // ============ HOPE GROWS (from earlier yes) ============
    'hope-grows': {
        id: 'hope-grows',
        chapter: 'Chapter 7',
        chapterTitle: 'A New Beginning',
        image: '/images/prologue.png',
        dialogues: [
            { id: 'd1', text: 'Wait... really?', delay: 0 },
            { id: 'd2', text: "You're willing to give this a chance?", delay: 1500 },
            { id: 'd3', text: 'My heart is racing right now...', delay: 3000 },
        ],
        emotion: 'hopeful',
        background: 'lights',
        nextSceneId: 'pre-final-yes',
    },

    // ============ PRE-FINAL YES ============
    'pre-final-yes': {
        id: 'pre-final-yes',
        dialogues: [
            { id: 'd1', text: "Then there's just one more thing to ask...", delay: 0 },
            { id: 'd2', text: 'The most important question.', delay: 2000 },
        ],
        emotion: 'hopeful',
        background: 'lights',
        nextSceneId: 'final-question',
    },

    // ============ FINAL QUESTION ============
    'final-question': {
        id: 'final-question',
        chapter: 'The Question',
        chapterTitle: '💕',
        image: '/images/night.png',
        dialogues: [
            { id: 'd1', text: '*takes a deep breath*', delay: 0 },
            { id: 'd2', text: "After everything I've shared...", delay: 2000 },
            { id: 'd3', text: 'All these feelings I have for you...', delay: 4000 },
        ],
        emotion: 'hopeful',
        background: 'stars',
        nextSceneId: 'final-question-ask',
    },

    'final-question-ask': {
        id: 'final-question-ask',
        dialogues: [
            { id: 'd1', text: 'So... will you be my Valentine?', delay: 0 },
        ],
        emotion: 'hopeful',
        background: 'stars',
        choices: [
            { id: 'final-yes', text: 'Yes!', nextSceneId: 'celebration', isYes: true },
            { id: 'final-no', text: 'No', nextSceneId: 'final-doubt', isNo: true },
        ],
    },

    // ============ FINAL DOUBT ============
    'final-doubt': {
        id: 'final-doubt',
        chapter: 'Not Yet...',
        chapterTitle: 'But Maybe Someday',
        image: '/images/doubt.png',
        dialogues: [
            { id: 'd1', text: "I understand...", delay: 0 },
            { id: 'd2', text: "This isn't a goodbye.", delay: 1500 },
            { id: 'd3', text: "It's just... not yet.", delay: 3000 },
        ],
        emotion: 'doubtful',
        background: 'rain',
        nextSceneId: 'final-doubt-continue',
    },

    'final-doubt-continue': {
        id: 'final-doubt-continue',
        dialogues: [
            { id: 'd1', text: "But every love story has its timing.", delay: 0 },
            { id: 'd2', text: "Maybe ours just hasn't begun yet.", delay: 2000 },
            { id: 'd3', text: "I'll be here. Whenever you're ready.", delay: 4000 },
        ],
        emotion: 'doubtful',
        background: 'rain',
        nextSceneId: 'one-more-chance',
    },

    'one-more-chance': {
        id: 'one-more-chance',
        dialogues: [
            { id: 'd1', text: "But before you go...", delay: 0 },
            { id: 'd2', text: "Can I ask just one more time?", delay: 1500 },
            { id: 'd3', text: "Will you be my Valentine?", delay: 3000 },
        ],
        emotion: 'hopeful',
        background: 'stars',
        choices: [
            { id: 'final-yes-2', text: "Okay... yes! ", nextSceneId: 'celebration', isYes: true },
            { id: 'final-no-2', text: "Maybe next time", nextSceneId: 'gentle-ending', isNo: true },
        ],
    },

    // ============ GENTLE ENDING ============
    'gentle-ending': {
        id: 'gentle-ending',
        chapter: 'To Be Continued...',
        chapterTitle: '💭',
        image: '/images/prologue.png',
        dialogues: [
            { id: 'd1', text: "Thank you for reading my story.", delay: 0 },
            { id: 'd2', text: "Even if the answer isn't yes today...", delay: 2000 },
            { id: 'd3', text: "I hope I made you smile.", delay: 4000 },
            { id: 'd4', text: "See you next time.", delay: 6000 },
        ],
        emotion: 'neutral',
        background: 'evening',
        isFinalScene: true,
        finalMessage: "This story isn't over... just to be continued.",
    },

    // ============ CELEBRATION ============
    'celebration': {
        id: 'celebration',
        chapter: 'Happy Ending',
        chapterTitle: 'Our Story Begins',
        image: '/images/celebration.png',
        dialogues: [
            { id: 'd1', text: 'YES!', delay: 0 },
            { id: 'd2', text: "You just made me the happiest person alive!", delay: 1500 },
            { id: 'd3', text: "I can't believe this is real...", delay: 3000 },
        ],
        emotion: 'celebration',
        background: 'celebration',
        nextSceneId: 'celebration-final',
    },

    'celebration-final': {
        id: 'celebration-final',
        dialogues: [
            { id: 'd1', text: 'Thank you for taking this journey with me.', delay: 0 },
            { id: 'd2', text: 'Thank you for saying yes.', delay: 2000 },
            { id: 'd3', text: "Thank you for being you.", delay: 4000 },
        ],
        emotion: 'celebration',
        background: 'celebration',
        isFinalScene: true,
        finalMessage: "You just turned this story into my favorite one",
    },
};

export const getScene = (sceneId: string): Scene => {
    return storyScenes[sceneId] || storyScenes['intro-1'];
};
