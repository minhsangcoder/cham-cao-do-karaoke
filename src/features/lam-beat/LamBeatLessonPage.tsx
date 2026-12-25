// /hoc-nhac/lam-beat/:bai: một bài của khóa Làm beat. Rời bài thì tắt đoạn đang nghe.
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { LAM_BEAT } from '../../content/lam-beat';
import LessonView from '../hoc-nhac/LessonView';
import { HOME, LAM_BEAT_PATH } from '../hoc-nhac/paths';
import BeatBlock from './BeatBlocks';
import { lessonSound } from './play';

export default function LamBeatLessonPage() {
  const { bai } = useParams();
  useEffect(() => () => lessonSound.stop(), [bai]);
  return <LessonView key={bai} course={LAM_BEAT} bai={bai} back={[[HOME, 'Học nhạc']]} path={LAM_BEAT_PATH} block={b => <BeatBlock b={b} />} onQuiz={() => lessonSound.stop()} />;
}
