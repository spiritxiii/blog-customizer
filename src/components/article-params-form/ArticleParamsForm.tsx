import { useState, useEffect, useRef, RefObject } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Spacing } from 'src/ui/spacing';
import { Text } from 'src/ui/text';
import clsx from 'clsx';

import {
	ArticleStateType,
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	spacingSize,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

interface ArticleParamsFormPropsI {
	isOpen: boolean;
	onClose: () => void;
	mainRef: RefObject<HTMLElement>;
}

export const ArticleParamsForm = ({
	isOpen,
	onClose,
	mainRef,
}: ArticleParamsFormPropsI) => {
	const [formState, setFormState] =
		useState<ArticleStateType>(defaultArticleState);

	const containerRef = useRef<HTMLDivElement>(null);

	const applyStyles = (state: ArticleStateType) => {
		if (!mainRef.current) return;

		mainRef.current.style.setProperty(
			'--font-family',
			state.fontFamilyOption.value
		);
		mainRef.current.style.setProperty(
			'--font-size',
			state.fontSizeOption.value
		);
		mainRef.current.style.setProperty('--font-color', state.fontColor.value);
		mainRef.current.style.setProperty(
			'--container-width',
			state.contentWidth.value
		);
		mainRef.current.style.setProperty(
			'--bg-color',
			state.backgroundColor.value
		);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		applyStyles(formState);
		onClose();
	};

	const handleResetForm = (e: React.FormEvent) => {
		e.preventDefault();
		setFormState(defaultArticleState);
		applyStyles(defaultArticleState);
		onClose();
	};

	useEffect(() => {
		if (!isOpen) return;

		const handleClickOutside = (event: MouseEvent) => {
			if (
				containerRef.current &&
				!containerRef.current.contains(event.target as Node)
			) {
				onClose();
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isOpen, onClose]);

	return (
		<div ref={containerRef}>
			{/* Я так понимаю, что не является Props Drilling прокидывание onClick в ArrowButton */}
			<ArrowButton isOpen={isOpen} onClick={onClose} />
			<aside
				className={clsx(styles.container, { [styles.container_open]: isOpen })}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleResetForm}>
					{/* Используем уже созданный компонент для вывода заголовка формы */}
					<Text as='h2' size={31} weight={800} uppercase>
						Задайте параметры
					</Text>
					{/* Создал отдельный компонент для вывода отступов между пунктами */}
					<Spacing height={spacingSize} />
					<Select
						title='Шрифт'
						selected={formState.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(option) =>
							setFormState((prev) => ({
								...prev,
								fontFamilyOption: option,
							}))
						}
						placeholder={defaultArticleState.fontFamilyOption.title}
					/>
					<Spacing height={spacingSize} />
					<RadioGroup
						title='Размер шрифта'
						name='fontSize'
						options={fontSizeOptions}
						selected={formState.fontSizeOption}
						onChange={(option) =>
							setFormState((prev) => ({
								...prev,
								fontSizeOption: option,
							}))
						}
					/>
					<Spacing height={spacingSize} />
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={formState.fontColor}
						onChange={(option) =>
							setFormState((prev) => ({
								...prev,
								fontColor: option,
							}))
						}
						placeholder={defaultArticleState.fontColor.title}
					/>
					<Spacing height={spacingSize} />
					<Separator />
					<Spacing height={spacingSize} />
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={formState.backgroundColor}
						onChange={(option) =>
							setFormState((prev) => ({
								...prev,
								backgroundColor: option,
							}))
						}
						placeholder={defaultArticleState.backgroundColor.title}
					/>
					<Spacing height={spacingSize} />
					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={formState.contentWidth}
						onChange={(option) =>
							setFormState((prev) => ({
								...prev,
								contentWidth: option,
							}))
						}
						placeholder={defaultArticleState.contentWidth.title}
					/>
					<Spacing height={spacingSize} />
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</div>
	);
};
