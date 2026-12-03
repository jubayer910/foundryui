/** Country flags (flag-icons, MIT) for regional pricing, served from public/flags. Countries without a file show nothing. */
const FLAGS = new Set("al am ar az ba bd bg bo br ci cl cm cn co do dz ec eg et ge gh hn hr hu id in iq jo ke kg kh kz la lb lk ma md me mk mm mx my ng ni np pe ph pk pl ro rs rw sn sv th tj tn tr tz ua ug uz vn xx za zm zw".split(" "));

export function Flag({ cc, className = "" }: { cc: string; className?: string }) {
  const c = cc.toLowerCase();
  if (!FLAGS.has(c)) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={"/flags/" + c + ".svg"} alt="" width={18} height={13.5} className={"inline-block h-[13.5px] w-[18px] shrink-0 rounded-[2px] object-cover align-[-2px] shadow-[0_0_0_1px_rgb(0_0_0/0.08)] " + className} />;
}
