"use client";

import Link from "next/link";
import SubjectCard from "../components/SubjectCard";
import SectionTitle from "../components/SectionTitle";
import Stat from "../components/Stat";
import ProgressBar from "../components/ProgressBar";
import { subjects } from "../data/subjects";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Question = { id: number; subject: string; topic: string; prompt: string; options: string[]; answer: number; explanation: string };


