import React from "react";
import Link from "next/link";

const MemberPage = ({ params } : {params : {id: string} }) => {
    return (
        <div>
            <h1>Member Page</h1>
            <p>This is the page for member with id: {params.id}</p>
            <p>Use the navigation bar to explore other members.</p>
            <p>Check out the <a href="/member">Member Home</a> for more members.</p>
        </div>
    )
};

export default MemberPage;