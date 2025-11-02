import { speciesAccent } from "../Utils/speciesColorMatching";

const PeopleCard = ({name, img, specie, popupCharactarModal, url}) => {
    const peopleId = url?.match(/\/(\d+)\/?$/)?.[1];
    return (
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 text-white rounded-[10px] cursor-pointer ${speciesAccent(specie)}`}
            onClick={() => popupCharactarModal(peopleId)}
        >
            <img src={img} alt="person-image" className="w-full h-40 sm:h-48 md:h-56 object-cover rounded-[10px]"/>
            <div className="p-3 sm:p-4 text-base sm:text-lg">
                {name}
            </div>
        </div>
    )
}

export default PeopleCard;