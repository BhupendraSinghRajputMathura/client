import React, { useState } from 'react';

import { Menu, LogOut, Box, ShoppingCart, Users, BarChart, FolderOpen, FileUserIcon, ChevronDown, DollarSign, Shield, Dumbbell, Apple, TrendingUp, Calendar, BookOpen, Award, UserPlus, LogIn, Key, Package, Pill, Bell, Newspaper, HelpCircle, Cog } from "lucide-react";
import { Link } from 'react-router-dom';

export const Sidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const sidebarHeight = 100;
  const [managementOpen, setManagementOpen] = useState(false);
  const [workoutDietOpen, setWorkoutDietOpen] = useState(false);
  const [ourServicesOpen, setOurServicesOpen] = useState(false);
  const [authenticationOpen, setAuthenticationOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const toggleManagement = () => {
    setManagementOpen(!managementOpen);
  };

  const toggleWorkoutDiet = () => {
    setWorkoutDietOpen(!workoutDietOpen);
  };

  const toggleOurServices = () => {
    setOurServicesOpen(!ourServicesOpen);
  };

  const toggleAuthentication = () => {
    setAuthenticationOpen(!authenticationOpen);
  };

  const toggleProducts = () => {
    setProductsOpen(!productsOpen);
  };

  return (
    <div>
      <aside className={`transition-all duration-300 bg-white border-r ${sidebarOpen ? 'w-64' : 'w-16'} shadow-sm sticky top-0 overflow-y-auto`} style={{ height: `${sidebarHeight}vh` }}>
        <div className="h-16 flex items-center px-4 justify-between border-b">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(s => !s)} className="p-2 rounded-md hover:bg-slate-100">
              <Menu size={18} />
            </button>
            {sidebarOpen && <span className="font-bold text-lg">StoreAdmin</span>}
          </div>
          {sidebarOpen ? (
            <div className="text-xs text-slate-500">v1.0</div>
          ) : null}
        </div>

        <nav className="p-3 mt-4">
          <a className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm" href="#">
            <BarChart size={18} />
            {sidebarOpen && <span>Dashboard</span>}
          </a>

          {/* Management dropdown */}
          <div>
            <button
              onClick={toggleManagement}
              className="flex items-center justify-between w-full gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm"
            >
              <div className="flex items-center gap-3">
                <Box size={18} />
                {sidebarOpen && <span>Management</span>}
              </div>
              {sidebarOpen && <ChevronDown size={18} className={`${managementOpen ? 'rotate-180' : ''} transition-transform`} />}
            </button>
            {managementOpen && sidebarOpen && (
              <div className="pl-8 flex flex-col gap-2 mt-1">
                <Link to="/members">
                  <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                    <Users size={16} />
                    <span>Members</span>
                  </a>
                </Link>
                <Link to="/trainers">
                  <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                    <Dumbbell size={16} />
                    <span>Trainers</span>
                  </a>
                </Link>
                <Link to="/finance">
                  <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <DollarSign size={16} />
                  <span>Finance</span>
                </a>
                </Link>
                <Link to="/security">
                  <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                    <Shield size={16} />
                    <span>Security</span>
                  </a>
                </Link>
              </div>
            )}
          </div>

          {/* Workout and Diet Plans dropdown */}
          <div>
            <button
              onClick={toggleWorkoutDiet}
              className="flex items-center justify-between w-full gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm"
            >
              <div className="flex items-center gap-3">
                <Dumbbell size={18} />
                {sidebarOpen && <span>Workout and Diet Plans</span>}
              </div>
              {sidebarOpen && <ChevronDown size={18} className={`${workoutDietOpen ? 'rotate-180' : ''} transition-transform`} />}
            </button>
            {workoutDietOpen && sidebarOpen && (
              <div className="pl-8 flex flex-col gap-2 mt-1">
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Dumbbell size={16} />
                  <span>workout routines</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Apple size={16} />
                  <span>custom diet plans</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <TrendingUp size={16} />
                  <span>progress tracking</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <BarChart size={16} />
                  <span>reports &amp; analytics</span>
                </a>
              </div>
            )}
          </div>

          {/* Our Services dropdown */}
          <div>
            <button
              onClick={toggleOurServices}
              className="flex items-center justify-between w-full gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm"
            >
              <div className="flex items-center gap-3">
                <FolderOpen size={18} />
                {sidebarOpen && <span>Our Services</span>}
              </div>
              {sidebarOpen && <ChevronDown size={18} className={`${ourServicesOpen ? 'rotate-180' : ''} transition-transform`} />}
            </button>
            {ourServicesOpen && sidebarOpen && (
              <div className="pl-8 flex flex-col gap-2 mt-1">
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Calendar size={16} />
                  <span>Classes &amp; Schedules</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <BookOpen size={16} />
                  <span>Courses</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Award size={16} />
                  <span>Franchise &amp; Membership</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Shield size={16} />
                  <span>Security</span>
                </a>
              </div>
            )}
          </div>

          {/* Authentication dropdown */}
          <div>
            <button
              onClick={toggleAuthentication}
              className="flex items-center justify-between w-full gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm"
            >
              <div className="flex items-center gap-3">
                <FileUserIcon size={18} />
                {sidebarOpen && <span>Authentication</span>}
              </div>
              {sidebarOpen && <ChevronDown size={18} className={`${authenticationOpen ? 'rotate-180' : ''} transition-transform`} />}
            </button>
            {authenticationOpen && sidebarOpen && (
              <div className="pl-8 flex flex-col gap-2 mt-1">
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <UserPlus size={16} />
                  <span>Sign up</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <LogIn size={16} />
                  <span>Sign In</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Key size={16} />
                  <span>Forgot &amp; reset Password</span>
                </a>
              </div>
            )}
          </div>

          {/* Products dropdown */}
          <div>
            <button
              onClick={toggleProducts}
              className="flex items-center justify-between w-full gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm"
            >
              <div className="flex items-center gap-3">
                <ShoppingCart size={18} />
                {sidebarOpen && <span>Products</span>}
              </div>
              {sidebarOpen && <ChevronDown size={18} className={`${productsOpen ? 'rotate-180' : ''} transition-transform`} />}
            </button>
            {productsOpen && sidebarOpen && (
              <div className="pl-8 flex flex-col gap-2 mt-1">
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Package size={16} />
                  <span>protein</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Pill size={16} />
                  <span>pre, intra &amp; post workout supplements</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Pill size={16} />
                  <span>amino acids supplements</span>
                </a>
                <a href="#" className="flex items-center gap-2 p-1 rounded hover:bg-slate-100 text-sm cursor-pointer">
                  <Pill size={16} />
                  <span>multivitamins &amp; minerals</span>
                </a>
              </div>
            )}
          </div>

          <a className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm" href="#">
            <Bell size={18} />
            {sidebarOpen && <span>Notification and Communication</span>}
          </a>

          <a className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm" href="#">
            <Newspaper size={18} />
            {sidebarOpen && <span>GYM Blog</span>}
          </a>

          <a className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm" href="#">
            <HelpCircle size={18} />
            {sidebarOpen && <span>Support Tickets</span>}
          </a>

          <a className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-sm" href="#">
            <Cog size={18} />
            {sidebarOpen && <span>Settings</span>}
          </a>
        </nav>

        <div className="mt-auto p-3">
          <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100">
            <LogOut size={16} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </div>
  );
};
