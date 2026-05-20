import { React, useState, useEffect } from "react";

const Card = ({datas, deleteComment, updateComment}) => {
    datas = datas.slice(0,6);

    return(
        datas.map((card) => (
            <div key={card.id} className="rounded-2xl w-full h-full flex flex-col p-4 justify-between" style={{backgroundColor: "var(--cyan)"}}>
                <div className="flex flex-col gap-2">
                    <h2 className="text-lg font-bold">{card.title}</h2>
                    <hr />
                    <h3 className="text-md">{card.body}</h3>
                </div>
                <div className="flex flex-row w-full h-1/10 gap-3 items-center justify-end">
                    <svg onClick={() => deleteComment(card.id)} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-icon lucide-trash"><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    <svg onClick={() => updateComment(card.id)} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil-icon lucide-pencil"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
                </div>
            </div>
        ))
    )
}

export default Card;