import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '304d6f5618e04442bb491a03741676d6'
                    }
                    'game-sessions-module': {
                        table: 'sys_app_module'
                        id: 'dd25193ae0a5482ebf9b919984a4a558'
                    }
                    'leaderboard-module': {
                        table: 'sys_app_module'
                        id: '45f393a9587d4b8b9f3b92ad8d5fceb6'
                    }
                    'minesweeper-app-menu': {
                        table: 'sys_app_application'
                        id: 'a52498c3906c43eba805e9c308e86cda'
                    }
                    'minesweeper-category': {
                        table: 'sys_app_category'
                        id: 'cd28850ee0c245e1b3ce8910e137dc1a'
                    }
                    'minesweeper-game-module': {
                        table: 'sys_app_module'
                        id: 'ffc91760c30a4c6cb4b74a930ee53ccf'
                    }
                    'minesweeper-game-page': {
                        table: 'sys_ui_page'
                        id: 'cd48eca1cd8d459a8ca615477c339734'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '26ab1e43b19c49ad91498b37b3bfbdbc'
                    }
                    'x_snc_minesweefdcl/main': {
                        table: 'sys_ux_lib_asset'
                        id: 'e3d09e408b5440e7a6f96bc58ef2dd42'
                    }
                    'x_snc_minesweefdcl/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '6b481d43d8084ba9b34d3231b80c840d'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '00c6b2c9201545c1a490d04f4a558483'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'time_seconds'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '06439b5403ef44ccb5745a14686766f4'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '07416c3a47014a3a9f249ea119b0fcaa'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'player_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0932888d10af4765b0abce77907103ee'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'difficulty'
                            value: 'expert'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1bed5ef7334d463a8e76f7e132e7834f'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'difficulty'
                            value: 'custom'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1c2bc78dd1e0451893a8ce80ba6a6f52'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'difficulty'
                            value: 'intermediate'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1df28fa3e910467da4f910de4b49e1b1'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28a6d666524f47d6b9d7fafdbaba9021'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'board_state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2a16e8d50fc04379b497de26862ae6b8'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'end_time'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3e00eb6361fb43d9bae60355f84faeda'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'time_seconds'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '445ecd9524f548269da16245db6496fe'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'game_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '46a2f30a59db4c83aed624a415a44fc3'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '47e94213cc4b4b4f8ae098533a71201c'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'cells_revealed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '48d56f5ecfe2409e9bebc19e23c1a5ca'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'end_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5f36bbef5b264d258a775ea488ee999f'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'is_active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6142022573c24f1da0643f2906f849f2'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'mines_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '622a43a334574d1b88d5f8765dc323ab'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'difficulty'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '68b61ef3131a43bbaa4b8399de6537c3'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'start_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6abbd68839b344859a8490cc74bde275'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6dbbdbc31a4a4292b53a651eaa4b9b0c'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'board_width'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6eac0abd2cc142eb9c5e588f3f5efcd0'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '71eb221188384f1690fc4643a190b955'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'board_height'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79225002116a4b84a3ab7211bd6b1f9b'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'player_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '793f62ea1f644c9f88c4f27ef90766eb'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7fd9d05622bb48d683c0120a7956a56f'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'completed_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '800d018115b5408483e4eac1797c17cf'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'game_status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '812b9e2875784cfca7364456ed57a486'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'board_width'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '81bc40f1be554e05be44e021f67dfd8e'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'difficulty'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '83beadd61a574494801fef3b0e9354e3'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'difficulty'
                            value: 'intermediate'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '854e2a24b74b4fff819894f88f72ba5b'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'mines_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '880c35ec49be4601b65b58221e059706'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'difficulty'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89f7fb4a3fd74ec0a4a24a437ff073c3'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'cells_revealed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8f9550c31cb14074883f291a32ffeac2'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9362f53446e142818510996ef77a8d56'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'game_status'
                            value: 'abandoned'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '985b97bfaca94bcf85bc6f2a4fb565ce'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'game_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9eed6b517d514f9fb4fa98bda338aea3'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'board_height'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a6770023b0bc4de7baf3a0ccbbee419a'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'flags_used'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa83dd0f477a419ab7f56786a9f4c678'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'is_active'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aeb350fee4a34d099467592aaa300347'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'difficulty'
                            value: 'beginner'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b1d3fb62d910433fbdd277a728eeaf38'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'difficulty'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b506066616814a1490d24ded2bfae660'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'player_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b5a0cdcdbeca4e19bc8e252ecfb3c991'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'mines_count'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b91a1ee4736b48269e8ea7c610ed9807'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'difficulty'
                            value: 'expert'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bf22dc6b80d44c6faed858442c82e6f5'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'difficulty'
                            value: 'beginner'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c035da3a49a14b54b37f5d1180df31f9'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'board_width'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c3f7fa58fc674e7eadec6089e385a765'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'difficulty'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c4a288bc3f6e4b55909ce5ba3f703eae'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'board_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5b9ceedfe4044dab41b1eec0bb1db10'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'board_height'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c6c68ebc83104a10875f8b3e9210e118'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'difficulty'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c9009dd7f474497ea63c6a4511cf9df4'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'player_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'caa9ea68f83a4f5198648415ede9068f'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'board_width'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cab90c1d9ac24be2aac90e030f50627a'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'start_time'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd18a771b7c334c3383cd18387ee53b53'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'board_height'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd27865589cab414fa3a3ce9f16baa98b'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'game_status'
                            value: 'won'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd52fd67785cd406b826a36435b072790'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'game_status'
                            value: 'lost'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd7332002ec1149d2aa083ef68eef464a'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                            element: 'completed_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da4a5cf908cc4c23b928f28b3810a450'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'game_status'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'dbeea26874cf4d998b6578d6aca9e99c'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de97496b171843b193ccf85ca7f5452c'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e8e13b866b54405e80542b161ce34848'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'flags_used'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ea59041608564f4f90ec70a53a86b62f'
                        key: {
                            name: 'x_snc_minesweefdcl_game_session'
                            element: 'mines_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'fc57895928f346868544e8025c88faf7'
                        key: {
                            name: 'x_snc_minesweefdcl_leaderboard'
                        }
                    },
                ]
            }
        }
    }
}
