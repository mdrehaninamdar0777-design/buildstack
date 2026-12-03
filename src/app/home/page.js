import HomeHeader from "@/components/home/HomeHeader";
import ContinueLearning from "@/components/home/ContinueLearning";
import TodaysGoal from "@/components/home/TodaysGoal";
import RecommendedRoadmaps from "@/components/home/RecommendedRoadmaps";
import RecommendedSkills from "@/components/home/RecommendedSkills";
import ContinueLastSession from "@/components/home/ContinueLastSession";
import QuickActions from "@/components/home/QuickActions";
import AppNavbar from "@/components/layout/AppNavbar";

import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function HomePage() {
    return (
        <ProtectedRoute>
            <main className="min-h-screen bg-white">
                <AppNavbar />

            <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10">

                {/* Home page content */}
                {/* Welcome */}
                <HomeHeader />

                {/* Continue Learning */}
                <div className="mt-7">
                    <ContinueLearning />
                </div>

                {/* Goal + Roadmaps */}
                <div className="mt-5 grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
                    <TodaysGoal />
                    <RecommendedRoadmaps />
                </div>

                {/* Skills + Last Session */}
                <div className="mt-5 grid gap-5 xl:grid-cols-2">
                    <RecommendedSkills />
                    <ContinueLastSession />
                </div>

                {/* Quick Actions */}
                <div className="mt-5">
                    <QuickActions />
                </div>

            </div>
        </main>
      </ProtectedRoute>
    );
}