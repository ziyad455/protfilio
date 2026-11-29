export const HeroCard = ({ imageUrl }: { imageUrl: string }) => (
    <figure className="portrait-mount">
        <img
            src={imageUrl}
            width="960"
            height="960"
            decoding="async"
            fetchPriority="high"
            alt="Portrait of Ziyad Tber"
        />
    </figure>
);
