// channel.js

import { db } from "./firebase.js";
import { state } from "./state.js";
import { $, escapeHTML } from "./ui.js";
import { loadMessages } from "./chat.js";
import { loadTyping } from "./typing.js";

import {
    collection,
    query,
    orderBy,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

export function initializeChannels() {

    onSnapshot(

        query(
            collection(db, "channels"),
            orderBy("order")
        ),

        snapshot => {

            const list = $("channelList");

            list.innerHTML = "";

            snapshot.forEach(doc => {

                const channel = doc.id;

                const data = doc.data();

                const button = document.createElement("button");

                button.className = "channel";

                if(channel === state.currentChannel){

                    button.classList.add("active");

                }

                button.innerHTML =
                    "# " + escapeHTML(data.name);

                button.onclick = () => {

                    state.currentChannel = channel;
                    state.currentChannelType = "channel";

                    document
                        .querySelectorAll(".channel")
                        .forEach(x=>x.classList.remove("active"));

                    button.classList.add("active");

                    loadMessages();
                    loadTyping();

                };

                list.appendChild(button);

            });

        }

    );

}