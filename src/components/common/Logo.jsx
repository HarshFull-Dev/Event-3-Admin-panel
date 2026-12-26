import React from 'react'

export default function Logo() {
    return (
        <span className="flex items-center gap-3">
            <svg viewBox="0 0 48 48" className="size-11 shrink-0" aria-hidden="true">
                <rect width="48" height="48" rx="12" fill="#E0B657" />
                <path d="M24 11 41 19 24 27 7 19Z" fill="#14284B" />
                <path d="M14 26v7c5 5 15 5 20 0v-7l-10 5Z" fill="#14284B" />
                <path d="M39 20v11" stroke="#14284B" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="text-2xl font-serif font-bold">CampusDesk</span>
        </span>
    )
}