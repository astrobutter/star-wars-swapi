/*

Search has a debounce feature
Auto pagination on scroll
Accent matching on species
*/
import { useCallback, useEffect, useRef, useState } from "react";
import { fetchPersonApiCall } from "../Services/getPeople";
import PeopleCard from "../Components/PeopleCard";
import useDebounce from "../hooks/useDebounceSearch";
import CharactarModalPopup from "../Components/CharactarModal";
import Spinner from "../Components/Spinner";

const People = () => {
    const [loading, setLoading] = useState(false);
    const [people, setPeople] = useState([]);
    const [filters, setFilters] = useState({});
    const [pagination, setPagination] = useState({
        page: 1,
        isNextPage: true,
    })
    const [characterModal, setCharacterModal] = useState();

    const debouncedSearch = useDebounce(filters?.search, 500);
    const isFetchingRef = useRef(false);

    // fetch people action that will call the fetchPersonApiCall, fn has dependency on debaounced seach and pagination
    const fetchPeople = useCallback(async (nextPage) => {
        if (isFetchingRef.current || !pagination?.isNextPage) return;
        isFetchingRef.current = true;
        setLoading(true);
        try {
            const params = {
                page: nextPage,
            }
            if ((debouncedSearch ?? "").trim()) params.search = debouncedSearch?.trim();

            const resp = await fetchPersonApiCall(params);
            setPeople(prev => [...prev, ...resp?.results]);

            const totalPages = Math.ceil(resp?.count / 10);
            const hasMore = nextPage < totalPages && resp?.results?.length > 0;

            setPagination(prev => ({ ...prev, isNextPage: hasMore }));
        } catch (error) {
            console.log(error);
        }
        setLoading(false);
        isFetchingRef.current = false;
    }, [debouncedSearch, pagination?.isNextPage]);

    //initial api call
    useEffect(() => {
        fetchPeople(pagination.page);
    }, [pagination.page, fetchPeople]);

    // when user search the state and pagination resets
    useEffect(() => {
        setPeople([]);
        setPagination({ page: 1, isNextPage: true });
    }, [debouncedSearch]);

    // scroll listeners
    useEffect(() => {
        function debounce(fn, delay) {
            let id;
            return (...args) => {
                clearTimeout(id);
                id = setTimeout(() => fn(...args), delay);
            };
        }

        const onScroll = debounce(() => {
            if (loading || !pagination.isNextPage) return;

            const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
            const distanceFromBottom = scrollHeight - (scrollTop + clientHeight);
            console.log(distanceFromBottom, 'dbm');
            
            if (distanceFromBottom < 500) {
                setPagination((prev) => ({ ...prev, page: prev.page + 1 }));
            }
        }, 500);

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [loading, pagination.isNextPage]);

    const popupCharactarModal = (value) => {
        setCharacterModal(value);
    }

    return (
        <div className="px-4 sm:px-6 lg:px-12 xl:px-20 relative">
            <div>
                <div className="flex gap-[1rem] my-[2rem]">
                    {/* <select
                        value={filters?.option}
                        onChange={e => setFilters(prev => ({ ...prev, option: e.target.value }))}
                    >
                        <option>Name</option>
                        <option value={'planet'}>Home World</option>
                        <option value={'film'}>Film</option>
                        <option value={'species'}>Species</option>
                    </select> */}
                    <div className="flex flex-row items-stretch sm:items-center gap-2 w-auto bg-white">
                        <input
                            type="text"
                            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                            value={filters?.search}
                            placeholder="Luke"
                            className="w-full sm:w-80 rounded-md bg-white/90 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        <button
                            onClick={(e) => setFilters(prev => ({ ...prev, search: '' }))}
                            className=" flex items-center justify-center line-0 shrink-0 rounded-md px-3 py-2 text-sm text-gray-700 bg-white hover:bg-gray-50 active:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-[1.5rem]  font-[300]"
                        >x</button>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5">
                {people?.map((person, idx) => (
                    <PeopleCard
                        key={idx}
                        name={person?.name}
                        img={`https://picsum.photos/id/${10 + idx}/200/300`}
                        specie={person?.species?.[0]}
                        url={person?.url}
                        popupCharactarModal={popupCharactarModal}
                    />
                ))}
            </div>
            {loading && <div className="w-full flex justify-center py-6"><Spinner /></div>}
            {!people.length && <div className="text-[1.95rem] font-[300] text-white align-center"> No Data Found</div>}
            {characterModal && <CharactarModalPopup id={characterModal} popupCharactarModal={popupCharactarModal} />}
        </div>
    )
}

export default People;