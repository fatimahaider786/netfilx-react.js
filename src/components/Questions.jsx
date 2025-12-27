import React, { useState } from 'react';

function Questions() {
    const QuestionAns = [
        {
            question: "What is Netflix?",
            answer: `Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want without a single commercial.`
        },
        {
            question: "How much does Netflix cost?",
            answer: `Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee.`
        },
        {
            question: "Where can i watch?",
            // Yahan backticks use kiye hain kyunki text multiple lines mein hai
            answer: `Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.
            
            You can also download your favorite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection.`
        },
        {
            question: "How do I cancel?",
            answer: `Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.`
        },
        {
            question: "What can I watch on Netflix?",
            answer: `Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.`
        },
        {
            question: "Is Netflix is good for kids?",
            answer: `The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.
            
            Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.`
        }
    ];

    const [selected, setSelected] = useState(null);

    const toggle = (i) => {
        if (selected === i) {
            return setSelected(null);
        }
        setSelected(i);
    };

    return (
        <div className='py-10 min-h-screen bg-black text-white px-5'>
            <div className='max-w-3xl mx-auto'>
                <h1 className='text-4xl font-bold text-center mb-10'>
                    Frequently Asked Questions
                </h1>
                {QuestionAns.map((item, i) => (
                    <div key={i} className='mb-2'>
                        <div 
                            className='text-2xl bg-[#2d2d2d] hover:bg-[#414141] p-5 flex items-center justify-between px-10 cursor-pointer transition-all duration-300'
                            onClick={() => toggle(i)}
                        >
                            <span>{item.question}</span>
                            <span className='text-4xl font-light'>
                                {selected === i ? '×' : '+'}
                            </span>
                        </div>
                        {selected === i && (
                            <div className='text-2xl bg-[#2d2d2d] p-5 mt-[2px] transition-all duration-500'>
                                {item.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Questions;