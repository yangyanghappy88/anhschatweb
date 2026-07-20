// main.js

import { initializeAuth, watchAuth } from "./auth.js";
import { initializeChat, loadMessages } from "./chat.js";
import { loadMembers, initializeMembers } from "./members.js";
import { loadGroups, initializeGroups } from "./groups.js";
import { initializeTyping, loadTyping } from "./typing.js";
import { initializeChannels, loadTyping } from "./channel.js";

/* start */

initializeAuth();
initializeChat();
initializeMembers();
initializeGroups();
initializeTyping();
initializeChannels()

/* auth */

watchAuth(() => {
    loadMessages();
    loadMembers();
    loadGroups();
    loadTyping();
});