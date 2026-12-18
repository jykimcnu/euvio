import { redirect } from "next/navigation";

// 시안 주소였던 /preview는 홈페이지로 넘깁니다.
export default function Page() {
  redirect("/");
}
