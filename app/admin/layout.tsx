import React from "react";

export default function AdminLayout({children} : {
    children: React.ReactNode;
}) {
    return (
        <main>
            <header className="border-b border-blue-800">Admin Layout</header>
            {children}
        </main>
    )
}