import React from 'react'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import { ChartLineComponent } from '../graph/ChartScreen';
import { BsChevronDown, BsDownload } from 'react-icons/bs';
import { useGlobalContext } from '../global/GlobalState';
import ModalComp from '../common/Modal';
import { useGetTransactions, useGetWallet } from '../hooks/useHooks';
import type { iButtonProps, listProps, PaymentListProps, UserTransactionData,  } from '../interfaces';
import { GoArrowUp } from 'react-icons/go';
import moment from 'moment';
import { MdReceiptLong } from 'react-icons/md';

const RevenueScreen:React.FC = () => {
  const { state, dispatch } = useGlobalContext();
  const {userWallet} = useGetWallet();
  const { userTransactions } = useGetTransactions();

  // read filters from global state (set by Modal Apply)
  const filters = state?.dataState as
    | {
        selectedTxns?: string[];
        selectedTxnsII?: string[];
        endDate?: string;
        startDate?: string;
        titleData?: string | null;
      }
    | null;

  const filteredTransactions = React.useMemo(() => {
  // Normalize incoming transactions into a plain array.
  // userTransactions may be an axios response or a wrapped object; handle both shapes:
  // - [] (already array)
  // - { data: [...] }
  // - { data: { data: [...] } }
  let data: any[] = [];
  const raw: any = userTransactions?.data;
  if (Array.isArray(raw)) data = raw;
  else if (raw && Array.isArray(raw.data)) data = raw.data;
  else if (Array.isArray(userTransactions)) data = (userTransactions as any) as any[];
  else data = [];
  if (!data || data.length === 0) return [] as typeof data;
    // helper to parse dates from filter strings (robust against different locales)
    const parseFilterDate = (s?: string | null) => {
      if (!s) return null;
      const d = new Date(s);
      if (!isNaN(d.getTime())) return d;
      // try moment fallback if available
      try {
        const m = moment(s, moment.ISO_8601, true);
        if (m && m.isValid()) return m.toDate();
      } catch (e) {
        // ignore
      }
      return null;
    };

    const start = parseFilterDate(filters?.startDate ?? null);
    const end = parseFilterDate(filters?.endDate ?? null);

    const title = filters?.titleData ?? null;
    // timeframe presets
    const now = new Date();
    let presetStart: Date | null = null;
    if (title === "Today") {
      presetStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    } else if (title === "Last 7 days") {
      presetStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
    } else if (title === "This month") {
      presetStart = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (title === "Last 3 months") {
      presetStart = new Date(now.getFullYear(), now.getMonth() - 2, 1);
    }

    const selectedTypes = filters?.selectedTxns ?? [];
    const selectedStatus = filters?.selectedTxnsII ?? [];

    // Determine which filters are active
    const hasDatePreset = !!presetStart;
    const hasDateRange = !!start || !!end;
    const hasTypeFilter = Array.isArray(selectedTypes) && selectedTypes.length > 0;
    const hasStatusFilter = Array.isArray(selectedStatus) && selectedStatus.length > 0;

    // If no filters are active, return original data
    if (!hasDatePreset && !hasDateRange && !hasTypeFilter && !hasStatusFilter) return data;

    return data.filter((tx: any) => {
      // For combinable filters we require ALL active filters to pass (AND semantics)
      // Parse tx date
      const txDate = tx?.date ? new Date(tx.date) : null;

      // 1) Preset date check
      if (hasDatePreset) {
        if (!txDate) return false;
        if (!(txDate >= (presetStart as Date) && txDate <= now)) return false;
      }

      // 2) Explicit date range check
      if (hasDateRange) {
        if (!txDate) return false;
        if (start && end) {
          if (!(txDate >= start && txDate <= end)) return false;
        } else if (start && !end) {
          if (!(txDate >= start)) return false;
        } else if (!start && end) {
          if (!(txDate <= end)) return false;
        }
      }

      // 3) Type filter
      if (hasTypeFilter) {
        const txType = ((tx.type || tx?.metadata?.type || tx?.metadata?.product_name) || "").toString().toLowerCase();
        const matchesType = selectedTypes.some((s) =>
          txType.includes(s.toString().toLowerCase())
        );
        if (!matchesType) return false;
      }

      // 4) Status filter
      if (hasStatusFilter) {
        const txStatus = ((tx.status || tx?.metadata?.status || tx?.metadata?.type) || "").toString().toLowerCase();
        const matchesStatus = selectedStatus.some((s) =>
          txStatus.includes(s.toString().toLowerCase())
        );
        if (!matchesStatus) return false;
      }

      // If all active checks passed, include the transaction
      return true;
    });
  }, [userTransactions, state?.dataState]);

  return (
    <main className="my-10 ">
      <main className="grid grid-cols-5 gap-4">
        <div className="col-span-4 ">
          <div className="flex items-center gap-14">
            <div>
              <div className="text-[12px] text-gray-500">Total Revenue</div>
              <div className="font-extrabold text-[36px]">
                USD {userWallet?.data?.total_revenue?.toLocaleString()}
              </div>
            </div>
            <div className="bg-black text-white px-8 py-2 rounded-full text-[16px]">
              Withdraw
            </div>
          </div>

          <div>
            <ChartLineComponent userTransactions={filteredTransactions} />
          </div>
        </div>
        <div>
          <PaymentList userWallet={userWallet?.data} />
        </div>
      </main>

      <main className="flex justify-between mt-28 border-b pb-2 border-gray-200 mb-5 ">
        <div>
          <p className="text-[24px] font-extrabold ">
            {filteredTransactions.length} Transaction
          </p>
          <p className="text-[14px] text-gray-500">
            {state?.dataState?.titleData
              ? state?.dataState?.titleData
              : "Your transactions "}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ModalComp />
          <Button
            name="filter_button"
            numb={
              filteredTransactions.length > 0
                ? filteredTransactions.length
                : undefined
            }
            icon={<BsChevronDown size={12} />}
            title={"Filter"}
            onClick={() => {
              dispatch({ type: "OPEN", payload: true });
            }}
          />
          <Button
            name="export_button"
            icon={<BsDownload size={12} />}
            title={"Export List"}
          />
        </div>
      </main>

      <main>
        {filteredTransactions?.map((el: UserTransactionData, i: number) => (
          <div
            className="flex justify-between items-center my-4"
            key={i * Math.random()}
          >
            <div className="flex gap-4">
              <div
                className={`w-[40px] h-[40px] rounded-full flex justify-center items-center ${
                  el?.type === "withdrawal" ? "bg-[#F9E3E0]" : "bg-[#E3FCF2]"
                } text-white`}
              >
                <GoArrowUp
                  className={`${
                    el?.type === "withdrawal"
                      ? "text-[#961100] rotate-45"
                      : "text-[#075132] -rotate-135"
                  }`}
                />
              </div>
              <div>
                <p className="text-[16px] font-semibold text-neutral-700">
                  {el?.metadata?.product_name || "Product Name"}
                </p>
                <p className="capitalize text-[14px] text-gray-400">
                  {el?.type === "deposit" ? (
                    <span className="text-[#0EA163]">Successful</span>
                  ) : (
                    el?.type
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-[16px] font-[DegularBold] text-neutral-900">
                USD{" "}
                {Number(el?.amount ?? 0).toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <p className="capitalize text-[14px] text-[#56616B]">
                {moment(el?.date).format("MMM DD, YYYY")}
              </p>
            </div>
          </div>
        ))}
      </main>

      {filteredTransactions?.length === 0 && (
        <main className="w-full min-h-[200px] flex flex-col items-center justify-start">
          <div>
            <div className="flex mb-3">
              <div className="bg-[#EFF1F6] text-[16px] mt-8 text-black px-2 py-2 rounded-lg">
                <MdReceiptLong size={25} />
              </div>
            </div>
            <p className="text-[28px] font-extrabold">
              No matching transaction found
              <br /> for the selected filter
            </p>
            <p className="text-[#56616B] mt-3">
              Change yout filters to see more results, or add a new <br />{" "}
              product
            </p>

            <button
              className="bg-[#EFF1F6] text-[16px] mt-8 text-black px-4 py-2 rounded-full cursor-pointer"
              onClick={() => {
                dispatch({ type: "DATA_STATE", payload: null });
              }}
            >
              Clear Filter
            </button>
          </div>
        </main>
      )}
    </main>
  );
}

export default RevenueScreen



const PaymentList: React.FC<PaymentListProps> = ({ userWallet }) => {

  const list:Array<listProps> = [
    {
      id: 1,
      title: "Ledger Balance",
      amount: `USD ${Number(userWallet?.ledger_balance ?? 0).toLocaleString(
        undefined,
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`,
    },
    {
      id: 1,
      title: "Total Payout",
      amount: `USD ${Number(userWallet?.total_payout ?? 0).toLocaleString(
        undefined,
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`,
    },
    {
      id: 1,
      title: "Total Revenue",
      amount: `USD ${Number(userWallet?.total_revenue ?? 0).toLocaleString(
        undefined,
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`,
    },
    {
      id: 1,
      title: "Pending Payment",
      amount: `USD ${Number(userWallet?.pending_payout ?? 0).toLocaleString(
        undefined,
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`,
    },
  ];

  return (
    <main>
      {list.map((item) => (
        <div key={item?.id! * Math.random()} className="flex flex-col gap-1 mb-6">
          <div className="text-gray-500 flex justify-between">
            <div className="text-[12px]">{item?.title}</div>
            <div>
              <AiOutlineInfoCircle />
            </div>
          </div>
          <div className="font-extrabold text-[28px]">{item?.amount}</div>
        </div>
      ))}
    </main>
  );
};


  const Button:React.FC<iButtonProps>  = ({icon, title, numb, onClick, name}) => {
    return (
      <button
      name={name}
        className="cursor-pointer bg-[#EFF1F6] text-black rounded-full px-5 py-[6px] text-[14px] flex items-center gap-2 "
        onClick={onClick}
      >
        <p className='text-[16px] font-bold'>{title} </p>
        {numb && (
          <p className="text-white bg-black rounded-full h-4 w-4 flex justify-center items-center text-[10px] ">
            {numb}
          </p>
        )}
        {icon}
      </button>
    );
  }