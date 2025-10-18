import React, { useState, useMemo } from "react";
import { useGlobalContext } from "../global/GlobalState";
import { BsChevronDown } from "react-icons/bs";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
 
  return (
    <div
      className={`fixed h-screen inset-0 z-50 flex items-center justify-end transition-all duration-500 ${
        isOpen ? "bg-black/30 visible opacity-100" : "invisible opacity-0"
      }`}
      onClick={onClose}
      style={{ pointerEvents: isOpen ? "auto" : "none" }}
    >
      <div
        className={`bg-white rounded-l-xl shadow-2xl w-full max-w-md p-6 h-full relative transform transition-all duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-[16px] font-bold text-gray-800 mb-4" >Filter</h2>
        
        <button
          className=" text-gray-400 hover:text-gray-600  hover:bg-gray-100  flex justify-center items-center rounded-full w-[30px] h-[30px] cursor-pointer"
          onClick={onClose}
        >
          &times; 
        </button>
</div>
        {children}
      </div>
    </div>
  );
};


export default function ModalComp() {
  const {state, dispatch} = useGlobalContext();
  const [buttonToggle, setButtonToggle] = useState<boolean>(false)

  const list = [
    {
        id:1,
        title: "Today",
    },
    {
        id:2,
        title: "Last 7 days",
    },
    {
        id:3,
        title: "This month",
    },
    {
        id:4,
        title: "Last 3 months",
    },
  ]

  const txnOptions = [
    "Store Transactions",
    "Get Tipped",
    "Withdrawals",
    "Chargebacks",
    "Cashbacks",
    "Refer & Earn",
  ];

  const txnOptionsII = [
    "Successful",
    "Pending",
    "Fail",
    
  ];

  const [txnOpen, setTxnOpen] = useState<boolean>(false);
  const [selectedTxns, setSelectedTxns] = useState<string[]>([...txnOptions]);

  const [txnOpenII, setTxnOpenII] = useState<boolean>(false);
  const [selectedTxnsII, setSelectedTxnsII] = useState<string[]>([...txnOptionsII]);

  const toggleTxn = (item: string) => {
    setSelectedTxns((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleTxnII = (item: string) => {
    setSelectedTxnsII((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  // Simple calendar state for custom date picker
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [calendarOpenFor, setCalendarOpenFor] = useState<"start" | "end" | null>(null);
  const today = new Date();
  const [calendarMonth, setCalendarMonth] = useState<number>(today.getMonth());
  const [calendarYear, setCalendarYear] = useState<number>(today.getFullYear());

  const startOfMonth = (y: number, m: number) => new Date(y, m, 1);
  const daysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

  const prevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((y) => y - 1);
    } else setCalendarMonth((c) => c - 1);
  };
  const nextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((y) => y + 1);
    } else setCalendarMonth((c) => c + 1);
  };

  const selectDay = (day: number) => {
    const d = new Date(calendarYear, calendarMonth, day);
    if (calendarOpenFor === "start") setStartDate(d);
    if (calendarOpenFor === "end") setEndDate(d);
  };

  const formatDate = (d: Date | null) => (d ? d.toLocaleDateString() : "");
const [titleData, setTitleData] = useState<string|null>(null)
  
  // derive comparable strings for dates (the same format used when dispatching)
  const startDateStr = startDate ? startDate.toLocaleDateString() : null;
  const endDateStr = endDate ? endDate.toLocaleDateString() : null;

  // helper to compare arrays regardless of order
  const arraysEqual = (a?: string[] | null, b?: string[] | null) => {
    if (!a && !b) return true;
    if (!a || !b) return false;
    if (a.length !== b.length) return false;
    const sa = [...a].map(String).sort();
    const sb = [...b].map(String).sort();
    for (let i = 0; i < sa.length; i++) if (sa[i] !== sb[i]) return false;
    return true;
  };

  // determine if local filter state differs from global dataState
  const isChanged = useMemo(() => {
    const global = state?.dataState ?? null;
    if (!global) {
      // if global has no data but local has any non-default selection, treat as changed
      const localHasChanges =
        !!titleData ||
        !!startDateStr ||
        !!endDateStr ||
        (selectedTxns && selectedTxns.length !== txnOptions.length) ||
        (selectedTxnsII && selectedTxnsII.length !== txnOptionsII.length);
      return localHasChanges;
    }

    const titleChanged = (global.titleData ?? null) !== (titleData ?? null);
    const startChanged = (global.startDate ?? null) !== startDateStr;
    const endChanged = (global.endDate ?? null) !== endDateStr;
    const typesEqual = arraysEqual(global.selectedTxns ?? null, selectedTxns ?? null);
    const statusEqual = arraysEqual(global.selectedTxnsII ?? null, selectedTxnsII ?? null);

    return titleChanged || startChanged || endChanged || !typesEqual || !statusEqual;
  }, [state?.dataState, titleData, startDateStr, endDateStr, selectedTxns, selectedTxnsII]);
  return (
    <div className="">
      <div className="max-w-2xl mx-auto ">
        <Modal
          isOpen={state?.open}
          onClose={() => {
            dispatch({ type: "OPEN", payload: false });
          }}
        >
          <div className="mt-8 flex flex-col h-[92%] ">
            <main className="flex gap-2">
              {list?.map(({ title, id }: { id: number; title: string }) => {
                return (
                  <button
                    key={id * Math.random()}
                    className={`hover:bg-gray-200 ${
                      title === titleData && "bg-gray-300 "
                    } border border-gray-200 flex-1 justify-center items-center flex rounded-full py-1 cursor-pointer text-[12px] `}

                    onClick={() => {
                      if(title === titleData){
                        setTitleData(null)
                      } else {
                        setTitleData(title)
                      }
                    }}
                  >
                    {title}
                  </button>
                );
              })}
            </main>

            <main className="mt-4 space-y-4">
              <div className="relative">
                <p className="text-sm font-medium mb-2">Date Range</p>
                <div className="flex gap-3">
                  <div
                    className="flex-1 bg-gray-100 rounded-lg py-3 px-4 text-sm cursor-pointer flex justify-between items-center"
                    onClick={() => {
                      calendarOpenFor
                        ? setCalendarOpenFor(null)
                        : setCalendarOpenFor("start");
                    }}
                  >
                    <p>
                      {startDate
                        ? startDate.toLocaleDateString()
                        : "Start date"}
                    </p>

                    <p
                      className={` transition-all duration-300 ${
                        calendarOpenFor === "start" ? "rotate-180 " : "rotate-0"
                      }`}
                    >
                      <BsChevronDown size={12} />
                    </p>
                  </div>
                  <div
                    className="flex-1 bg-gray-100 rounded-lg py-3 px-4 text-sm cursor-pointer flex justify-between items-center"
                    onClick={() => {
                      calendarOpenFor
                        ? setCalendarOpenFor(null)
                        : setCalendarOpenFor("end");
                    }}
                  >
                    <p>{endDate ? endDate.toLocaleDateString() : "End date"}</p>

                    <p
                      className={` transition-all duration-300 ${
                        calendarOpenFor === "end" ? "rotate-180 " : "rotate-0"
                      }`}
                    >
                      <BsChevronDown size={12} />
                    </p>
                  </div>
                </div>

                {calendarOpenFor && (
                  <div className="absolute left-0 mt-2 pt-4 bg-white border rounded-lg shadow-lg p-3 z-50 w-full">
                    <div className="flex items-center justify-between mb-2">
                      <button
                        onClick={prevMonth}
                        className="px-2 rotate-90 cursor-pointer"
                      >
                        <BsChevronDown size={18} />
                      </button>
                      <div className="font-bold">
                        {new Date(calendarYear, calendarMonth).toLocaleString(
                          undefined,
                          { month: "long", year: "numeric" }
                        )}
                      </div>
                      <button
                        onClick={nextMonth}
                        className={`px-2 rotate-270 cursor-pointer`}
                      >
                        <BsChevronDown size={18} />
                      </button>
                    </div>

                    <div className=" mt-5 grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-2">
                      {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                        <div key={d} className="">
                          {d}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {(() => {
                        const firstDay = new Date(
                          calendarYear,
                          calendarMonth,
                          1
                        ).getDay();
                        const total = daysInMonth(calendarYear, calendarMonth);
                        const blanks = (firstDay + 6) % 7; // convert to Mon start
                        const cells = [] as any[];
                        for (let i = 0; i < blanks; i++)
                          cells.push(<div key={"b" + i} />);
                        for (let d = 1; d <= total; d++) {
                          const isSelectedStart =
                            startDate &&
                            startDate.getFullYear() === calendarYear &&
                            startDate.getMonth() === calendarMonth &&
                            startDate.getDate() === d;
                          const isSelectedEnd =
                            endDate &&
                            endDate.getFullYear() === calendarYear &&
                            endDate.getMonth() === calendarMonth &&
                            endDate.getDate() === d;
                          cells.push(
                            <button
                              key={d}
                              onClick={() => {
                                setCalendarOpenFor(null);
                                selectDay(d);
                              }}
                              className={`w-10 h-10 inline-flex items-center justify-center ${
                                isSelectedStart || isSelectedEnd
                                  ? "bg-black text-white"
                                  : "text-sm text-gray-700"
                              } rounded-full`}
                            >
                              {d}
                            </button>
                          );
                        }
                        return cells;
                      })()}
                    </div>
                  
                  </div>
                )}
              </div>

              <div className="relative">
                <p className="text-sm font-medium mb-2">Transaction Type</p>

                <div
                  className="w-full bg-gray-100 rounded-lg py-3 px-4 text-sm flex items-center justify-between cursor-pointer"
                  onClick={() => {
                    setTxnOpen((s) => !s);
                    setTxnOpenII(false);
                  }}
                  role="button"
                  aria-haspopup="listbox"
                >
                  <div className="truncate">
                    {selectedTxns.length === txnOptions.length
                      ? txnOptions.join(", ")
                      : selectedTxns.join(", ")}
                  </div>
                  <BsChevronDown size={12} />
                </div>

                {txnOpen && (
                  <div className="absolute z-40 left-0 right-0 mt-2 bg-white border rounded-lg shadow-lg p-3 max-h-120 overflow-auto">
                    {txnOptions.map((opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-3 cursor-pointer transition-all duration-300 hover:bg-gray-50 my-2 px-1 pl-2 p-3"
                      >
                        <input
                          type="checkbox"
                          checked={selectedTxns.includes(opt)}
                          onChange={() => toggleTxn(opt)}
                          className="w-4 h-4 accent-black bg-white border-gray-300 rounded-sm"
                        />
                        <span className="text-sm">{opt}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p className="text-sm font-medium mb-2">Transaction Status</p>

                <div
                  className="w-full bg-gray-100 rounded-lg py-3 px-4 text-sm flex items-center justify-between cursor-pointer"
                  role="buttonStatus"
                  aria-haspopup="listbox"
                  onClick={() => {
                    setTxnOpenII((s) => !s);
                    setTxnOpen(false);
                  }}
                >
                  {/* <div className="truncate">Successful, Pending, Failed</div> */}
                  <div className="truncate">
                    {selectedTxnsII.length === txnOptionsII.length
                      ? txnOptionsII.join(", ")
                      : selectedTxnsII.join(", ")}
                  </div>
                  <BsChevronDown size={12} />
                </div>

                {txnOpenII && (
                  <div className="absolute z-40 left-0 right-0 mt-2 bg-white border rounded-lg shadow-lg p-3 max-h-120 overflow-auto mx-6">
                    {txnOptionsII.map((opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-3 cursor-pointer transition-all duration-300 hover:bg-gray-50 my-2 px-1 pl-2 p-3"
                      >
                        <input
                          type="checkbox"
                          checked={selectedTxnsII.includes(opt)}
                          onChange={() => toggleTxnII(opt)}
                          className="w-4 h-4 accent-black bg-white border-gray-300 rounded-sm"
                        />
                        <span className="text-sm">{opt}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </main>

            <div className="flex-1" />
            <div className="flex gap-3">
              <button
                className="border border-gray-200 flex-1 justify-center items-center flex rounded-full py-2 cursor-pointer"
                onClick={() => {
                 
                  dispatch({ type: "DATA_STATE", payload: null });
                  setSelectedTxns([...txnOptions]);
                  setSelectedTxnsII([...txnOptionsII]);
                  setStartDate(null);
                  setEndDate(null);
                  setTitleData(null);
                }}
              >
                Clear
              </button>
              <button
                className={`border border-gray-100 flex-1 justify-center items-center flex rounded-full py-2 text-white cursor-pointer ${
                  isChanged ? "bg-black" : "bg-gray-300"
                }`}
                onClick={() => {
                  dispatch({ type: "OPEN", payload: false });
                  dispatch({
                    type: "DATA_STATE",
                    payload: {
                      selectedTxns,
                      selectedTxnsII,
                      endDate: endDate ? endDate!.toLocaleDateString() : null,
                      startDate: startDate ? startDate!.toLocaleDateString() : null,
                      titleData,
                    },
                  });

                }}
              >
                Apply
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
