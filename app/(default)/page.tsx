import Covers from "@/components/covers";
import Hero from "@/components/hero";
import Input from "@/components/input";

export default function () {
  return (
    <div className="w-full px-6">
      <div className="w-full bg-primary text-primary-foreground text-center text-sm py-2 rounded-md mt-4">
        欢迎使用 AI 红包封面，快来生成属于你的专属封面吧！
      </div>
      <Hero />
      <Input />
      <Covers />
    </div>
  );
}
